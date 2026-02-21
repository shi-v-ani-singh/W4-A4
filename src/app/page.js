"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-violet-400 gap-y-6">
      <h1 className="text-5xl font-bold text-gray-800">Welcome to Secure Dashboard</h1>
      <p className="text-gray-600 text-lg">Please login or register to continue.</p>
      <div className="flex gap-4">
        <button
          onClick={() => router.push("/login")}
          className="px-6 py-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-colors"
        >
          Login
        </button>
        <button
          onClick={() => router.push("/register")}
          className="px-6 py-3 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition-colors"
        >
          Register
        </button>
      </div>
    </div>
  );
}