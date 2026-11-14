
import express from "express";
import CityController from "../controllers/CityController.js";

const router = express.Router();

router.get("/", CityController.getAllCities);
router.post("/route-coordinates", CityController.getRouteCoordinates);
router.get("/:id", CityController.getCityById);

export default router;
