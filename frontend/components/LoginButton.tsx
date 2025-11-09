"use client";

import { useDispatch } from "react-redux";

export default function LoginButton() {
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const res = await fetch("/auth/login");
      const result = await res.json();
      console.log("result ==>>> ", result);
    } catch (error) {
      console.log("error ==>>> ", error);
    }
  };
  return (
    <button onClick={handleLogin} className="button login">
      Log In
    </button>
  );
}
