"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "../src/lib/api";
import NavLink from "./NavLink";
import LogoutButton from "./LogoutButton";
import { RootState } from "../src/store";
import { setUser } from "@/src/store/slices/authSlice";

const Navbar = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  const dispatch = useDispatch();
  const fetchCurrentUser = async () => {
    try {
      const res = await axios.get("/auth/me");
      dispatch(setUser(res.data));
    } catch (error) {
      console.log("Error: from get user ==>>> ", error);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <nav className="flex gap-2 justify-between p-4 bg-sky-700">
      <NavLink link="/" text="Home" />

      <div className="flex gap-2">
        <NavLink link="/listings" text="Listings" />
        {user ? (
          <LogoutButton />
        ) : (
          <>
            <NavLink link="/auth/register" text="Register" />
            <NavLink link="/auth/login" text="Login" />
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
