"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [name, setName] = useState("");

  useEffect(() => {
    const token = Cookies.get("token");
    const currentUser = Cookies.get("currentUser");
    const users = JSON.parse(Cookies.get("users") || "{}");

    if (!token || !currentUser || !users[currentUser]) {
      router.push("/login");
      return;
    }

    setName(users[currentUser].name);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-violet-500">
      <div className="bg-white p-12 rounded-3xl shadow-xl w-96 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome, {name}!</h1>
        <p className="text-gray-600 mb-6">This is your dashboard. You can add stats, cards, etc.</p>
        <button
          onClick={() => {
            Cookies.remove("token");
            Cookies.remove("currentUser");
            router.push("/login");
          }}
          className="bg-red-500 text-white py-2 px-4 rounded-xl hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}