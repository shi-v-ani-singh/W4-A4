"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Eye, EyeOff } from "lucide-react";

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data) => {
        const users = JSON.parse(Cookies.get("users") || "{}");
        if (!users[data.email]) {
            alert("User not found! Please register.");
            router.push("/register");
            return;
        }

        if (users[data.email].password !== data.password) {
            alert("Incorrect password!");
            return;
        }

        // Login successful
        Cookies.set("token", "fake-jwt-token");
        Cookies.set("currentUser", data.email);
        alert(`Welcome back, ${users[data.email].name}!`);
        router.push("/dashboard");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-violet-500">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-12 rounded-3xl shadow-xl w-96 flex flex-col gap-6"
            >
                <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>

                {/* Email */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-700 font-medium">Email <span className="text-red-500">*</span></label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                        className={`border px-4 py-3 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 
              ${errors.email ? "border-red-500" : "border-gray-300"} placeholder:text-gray-400`}
                    />
                    {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1 relative">
                    <label className="text-gray-700 font-medium">Password <span className="text-red-500">*</span></label>
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        {...register("password")}
                        className={`border px-4 py-3 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 
              ${errors.password ? "border-red-500" : "border-gray-300"} placeholder:text-gray-400 pr-10`}
                    />
                    <span
                        className="absolute right-3 top-9.5 cursor-pointer text-gray-400"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </span>
                    {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
                </div>

                <button
                    type="submit"
                    className="bg-indigo-600 text-white py-3 rounded-2xl hover:bg-indigo-700 transition-colors font-semibold"
                >
                    Login
                </button>
                <p className="text-center text-gray-500 text-sm mt-2">
                    Don’t have an account?{" "}
                    <span
                        onClick={() => router.push("/register")}
                        className="text-indigo-600 cursor-pointer hover:underline"
                    >
                        Register
                    </span>
                </p>
            </form>
        </div>
    );
}