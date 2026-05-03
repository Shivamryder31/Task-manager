"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setAuth } from "@/store/slices/authSlice";

export default function LoginPage() {
    const router = useRouter();

    const dispatch = useDispatch();

    const handleLogin = async (data: any) => {
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                toast.error(result.message);
                return;
            }

            // Save in Redux
            dispatch(
                setAuth({
                    user: result.user,
                    token: result.token,
                })
            );

            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));

            toast.success("Login successful");

            router.push("/tasks");

        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    return <AuthForm type="login" onSubmit={handleLogin} />;
}