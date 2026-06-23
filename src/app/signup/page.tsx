"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0 && user.username.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  const onSignup = async () => {
    try {
      setLoading(true);
      console.log("Signing up with:", user);
      const response = await axios.post("/api/users/signup", user);
      console.log("Signup success", response.data);
      toast.success("Signup successful! Redirecting...");
      
      // Redirect to login page
      router.push("/login");
    } catch (error: any) {
      console.log("Signup failed", error.message);
      toast.error(error.response?.data?.message || error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">{loading ? "Loading..." : "Signup"}</h1>
      <hr />
      
      <label htmlFor="username">Username</label>
      <input
        className="border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black p-2 w-full"
        type="text"
        id="username"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="Username"
        disabled={loading}
      />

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
        onClick={onSignup}
        disabled={buttonDisabled || loading}
        className={`bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 ${
          buttonDisabled || loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Signing up..." : buttonDisabled ? "Fill all fields" : "Signup"}
      </button>
      
      <Link href="/login" className="text-blue-500 hover:underline mt-2">
        Already have an account? Login
      </Link>
    </div>
  );
}