import { saveTracking } from "@/actions/tracking";
import { TrackingForm } from "@/components/tracking-form";
import { requireUser } from "@/lib/auth";

export default async function ProfilePage() {
  const { firstName, lastName, email } = await requireUser();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-2 text-muted-foreground">{email}</p>
      </div>
      <TrackingForm button="Save profile" action={saveTracking.bind(null, "profile")} fields={[
        { name: "firstName", label: "First name", value: firstName },
        { name: "lastName", label: "Last name", value: lastName },
      ]} />
    </div>
  );
}
