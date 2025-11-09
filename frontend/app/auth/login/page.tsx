"use client";
import { useState } from "react";
import axios from "../../../src/lib/api";
import { useDispatch } from "react-redux";
import { setAuth } from "../../../src/store/slices/authSlice";
import Link from "next/link";
import Input from "@/components/share/Input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post("/auth/login", { email, password });
      dispatch(
        setAuth({
          token: res.data.token,
          user: res.data.user,
        })
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-sm mx-auto p-8 shadow rounded-lg flex flex-col gap-8">
      <h1 className="text-center text-2xl text-sky-700">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Input
          label="Email"
          name="email"
          value={email}
          placeholder={"Enter your email"}
          handleChange={(value) => setEmail(value)}
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={password}
          placeholder={"Enter your password"}
          handleChange={(value) => setPassword(value)}
          required
        />
        <button
          type="submit"
          className="w-fit px-4 py-1 rounded-sm bg-sky-700 text-white hover:text-gray-200 cursor-pointer border text-center"
        >
          Login
        </button>
      </form>
      <p className="text-center text-sm">
        Don't have an account?{" "}
        <Link href="/auth/register" className="text-sky-700 hover:text-sky-600">
          Register
        </Link>
      </p>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
