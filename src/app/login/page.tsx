"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios"; // ✅ Fixed import (removed curly braces)
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = React.useState(false);
  const [buttonDisabled, setButtonDisabled] = React.useState(true);

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  const onLogin = async () => {
    try {
      setLoading(true);
      console.log("Logging in with:", user.email);
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      toast.success("Login successful!");
      
      // Store user data or token if needed
      // localStorage.setItem("token", response.data.token);
      
      // Redirect to home page or dashboard
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed", error.message);
      toast.error(error.response?.data?.message || error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">{loading ? "Logging in..." : "Login"}</h1>
      <hr />

      <label htmlFor="email">Email</label>
      <input
        className="border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black p-2 w-full"
        type="email"
        id="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
        disabled={loading}
      />

      <label htmlFor="password">Password</label>
      <input
        className="border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black p-2 w-full"
        type="password"
        id="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="Password"
        disabled={loading}
      />

      <button
        onClick={onLogin}
        disabled={buttonDisabled || loading}
        className={`bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 ${
          buttonDisabled || loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
      
      <Link href="/signup" className="text-blue-500 hover:underline mt-2">
        Don't have an account? Signup
      </Link>
    </div>
  );
}