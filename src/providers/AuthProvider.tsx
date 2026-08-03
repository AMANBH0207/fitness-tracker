"use client";

import { useEffect } from "react";
import { useMeQuery } from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/authSlice";

export default function AuthProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const dispatch = useAppDispatch();

    const { data, isSuccess } = useMeQuery();

    useEffect(() => {
        if (isSuccess && data?.user) {
            dispatch(setUser(data.user));
        }
    }, [data, isSuccess, dispatch]);

    return <>{children}</>;
}