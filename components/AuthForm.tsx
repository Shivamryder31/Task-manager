"use client";

import { useState } from "react";
import { AuthFormData } from "@/types/auth";
import Link from "next/link";

export default function AuthForm({
  type,
  onSubmit,
}: {
  type: "login" | "signup";
  onSubmit: (data: AuthFormData) => void;
}) {
  const [form, setForm] = useState<AuthFormData>({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Email & Password required");
      return;
    }

    if (type === "signup" && !form.name) {
      alert("Name required");
      return;
    }

    onSubmit(form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-xl p-8">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          {type === "login" ? "Welcome Back 👋" : "Create Account 🚀"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {type === "signup" && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
              onChange={handleChange}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
            onChange={handleChange}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-white text-indigo-600 font-semibold hover:bg-gray-200 transition duration-200"
          >
            {type === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center mt-5 text-sm text-white/80">
          {type === "login" ? (
            <>
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-white font-semibold underline">
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/auth/login" className="text-white font-semibold underline">
                Login
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}