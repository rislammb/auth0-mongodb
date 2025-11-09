"use client";

import { RootState } from "@/src/store";
import { redirect } from "next/navigation";
import { useSelector } from "react-redux";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useSelector((state: RootState) => state.auth.user);

  return user ? redirect("/") : children;
}
