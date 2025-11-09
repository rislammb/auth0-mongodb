import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserId {
  _id: string;
  name: string;
  email: string;
}

interface HostId {
  _id: string;
  rating: string;
  userId: UserId;
}

interface Listing {
  _id: string;
  title: string;
  description: string;
  hostId: HostId;
}

interface ListingState {
  items: Listing[];
  loading: boolean;
}

const initialState: ListingState = {
  items: [],
  loading: false,
};

const listingSlice = createSlice({
  name: "listings",
  initialState,
  reducers: {
    setListings(state, action: PayloadAction<Listing[]>) {
      state.items = action.payload;
      state.loading = false;
    },
    addListing(state, action: PayloadAction<Listing>) {
      state.items.push(action.payload);
    },
    removeListing(state, action: PayloadAction<string>) {
      state.items = state.items.filter((l) => l._id !== action.payload);
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
});

export const { setListings, addListing, removeListing, setLoading } =
  listingSlice.actions;
export default listingSlice.reducer;
