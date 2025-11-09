import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  _id: string;
  email: string;
  name?: string;
  role?: string;
  createdAt?: string;
}

interface AuthState {
  loading: boolean;
  token: string | null;
  user: AuthUser | null;
}

const initialState: AuthState = {
  loading: false,
  token: null,
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuth(
      state,
      action: PayloadAction<{
        token: string;
        user: AuthUser;
      }>
    ) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.loading = false;
      if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload.token);
      }
    },
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
});

export const { setAuth, setUser, clearAuth, setLoading } = userSlice.actions;
export default userSlice.reducer;
