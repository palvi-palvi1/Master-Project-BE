import express from "express"
import busRoute from "./routes/BusRoute.js";

const app = express();

app.use(express.json());

app.use('/bus', busRoute );
export default app;