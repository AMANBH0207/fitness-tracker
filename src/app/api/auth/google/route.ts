import { createRemoteJWKSet, jwtVerify } from "jose";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { loginResponse } from "@/lib/login-response";
import { z } from "zod";

const keys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const profileSchema = z.object({
  sub: z.string().min(1).max(191),
  email: z.email().max(191),
  email_verified: z.literal(true),
  given_name: z.string().optional(),
  family_name: z.string().optional(),
  name: z.string().optional(),
});

function fail(message: string, status: number) {
  return Response.json({ success: false, message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return fail("Open FitTrack to sign in with Google.", 403);
  }
  const audience = process.env.GOOGLE_CLIENT_ID;
  if (!audience) return fail("Google sign-in is not configured yet.", 503);
  const input = await request.json().catch(() => null);
  if (typeof input?.credential !== "string" || input.credential.length > 12000) {
    return fail("Google sign-in was incomplete. Please try again.", 400);
  }
  let profile;
  try {
    const { payload } = await jwtVerify(input.credential, keys, {
      algorithms: ["RS256"], audience, issuer: ["accounts.google.com", "https://accounts.google.com"],
      requiredClaims: ["exp", "iat", "sub"],
    });
    profile = profileSchema.parse(payload);
  } catch {
    return fail("Google could not verify this sign-in. Please try again.", 401);
  }
  const googleSubject = profile.sub;
  const existing = await prisma.user.findUnique({ where: { googleSubject } });
  if (existing) return loginResponse(existing);
  try {
    const user = await prisma.user.create({ data: {
      googleSubject, email: profile.email,
      firstName: (profile.given_name || profile.name || profile.email.split("@")[0]).slice(0, 191),
      lastName: (profile.family_name || "").slice(0, 191),
    } });
    return loginResponse(user);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const concurrent = await prisma.user.findUnique({ where: { googleSubject } });
      if (concurrent) return loginResponse(concurrent);
      return fail("This email already has a FitTrack account. Use its original sign-in method.", 409);
    }
    return fail("FitTrack could not complete sign-in. Please try again.", 503);
  }
}
