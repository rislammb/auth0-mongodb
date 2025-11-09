import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db";

import authRoutes from "./routes/authRoutes";
import listingRoutes from "./routes/listingRoutes";
import hostRoutes from "./routes/hostRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use(authRoutes);
app.use(listingRoutes);
app.use(hostRoutes);

const PORT = process.env.PORT || 4000;

const start = async () => {
  await connectDB();
  app.listen(PORT, () =>
    console.log(`🚀 Backend running on http://localhost:${PORT}`)
  );
};

start();
