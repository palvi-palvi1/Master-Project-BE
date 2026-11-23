import "dotenv/config";
import express from "express";
import cors from "cors";

import BusRoute from "./routes/BusRoute.js";
import CityRoute from "./routes/CityRoute.js";
import TravelAdvisoryRoute from "./routes/TravelAdvisoryRoute.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/bus", BusRoute);
app.use("/city", CityRoute);
app.use("/api/travel-advisory-route", TravelAdvisoryRoute);

export default app;