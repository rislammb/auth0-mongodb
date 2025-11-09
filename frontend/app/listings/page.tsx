"use client";
import { FormEvent, useEffect, useState } from "react";
import axios from "../../src/lib/api";
import { useDispatch, useSelector } from "react-redux";
import {
  setListings,
  addListing,
  removeListing,
} from "../../src/store/slices/listingSlice";
import { RootState } from "../../src/store";
import Input from "@/components/share/Input";

export default function ListingsPage() {
  const dispatch = useDispatch();
  const listings = useSelector((state: RootState) => state.listings.items);
  const user = useSelector((state: RootState) => state.auth.user);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("/listings");
        dispatch(setListings(res.data));
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (!user) return alert("Login required");
      if (!title || !description)
        return alert("title and description required");
      const res = await axios.post("/listings", { title, description });
      dispatch(addListing(res.data));
      setTitle("");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Create failed");
    }
  };

  const deleteListing = async (id: string) => {
    try {
      await axios.delete(`/listings/${id}`);
      dispatch(removeListing(id));
    } catch (err: any) {
      alert(err?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <h1 className="text-center text-2xl text-sky-700">Listings</h1>
      {user && (
        <form
          onSubmit={handleSubmit}
          className="flex gap-3 px-4 py-8 items-center shadow rounded-md"
        >
          <Input
            name="title"
            value={title}
            placeholder={"Enter listing title"}
            handleChange={(value) => setTitle(value)}
            className="flex-1"
            required
          />
          <Input
            name="description"
            value={description}
            placeholder={"Enter listing description"}
            handleChange={(value) => setDescription(value)}
            className="flex-1"
            required
          />
          <button
            type="submit"
            className="px-4 py-1 rounded-sm bg-sky-700 text-white hover:text-gray-200 cursor-pointer border text-center"
          >
            Create
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4 px-4 py-8 shadow rounded-md">
        <h3 className="text-lg text-sky-700">Recent Listings</h3>
        <ul className="flex flex-col gap-3">
          {listings.length ? (
            listings.map((listing) => (
              <li key={listing._id} className="flex flex-col gap-1">
                <p className="flex gap-2 justify-between">
                  <span className="font-bold">{listing.title}</span>{" "}
                  {listing?.hostId?.userId?._id === user?._id && (
                    <button
                      className="cursor-pointer text-sm text-red-700"
                      onClick={() => deleteListing(listing._id)}
                    >
                      Delete
                    </button>
                  )}
                </p>{" "}
                <p>{listing.description.substring(0, 93)}</p>
              </li>
            ))
          ) : (
            <li>Listing not found!</li>
          )}
        </ul>
      </div>
    </div>
  );
}
