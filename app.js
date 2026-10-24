import express from "express"
import busRoute from "./routes/BusRoute.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.use('/bus', busRoute );
export default app;