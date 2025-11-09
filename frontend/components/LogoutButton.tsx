import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "@/src/store/slices/authSlice";
import { RootState } from "../src/store";

export default function LogoutButton() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = async () => {
    dispatch(clearAuth());
  };

  return (
    <button
      onClick={handleLogout}
      className="text-white hover:text-gray-200 flex gap-1 items-center cursor-pointer"
    >
      <span className="bg-amber-600 w-7 h-7 rounded-full flex items-center justify-center">
        {user?.name?.charAt(0)}
      </span>
      <span>Log Out</span>
    </button>
  );
}
