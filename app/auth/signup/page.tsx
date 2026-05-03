"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { toast } from "react-toastify";

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = async (data: any) => {
    try {
      const res = await fetch("/api/auth/signup", {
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

      toast.success("Signup successful");

      router.push("/auth/login");

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return <AuthForm type="signup" onSubmit={handleSignup} />;
}