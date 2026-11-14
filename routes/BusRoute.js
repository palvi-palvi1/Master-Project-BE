import BusController from "../controllers/BusController.js";

import express from "express";
const router = express.Router();

router.get('/',BusController.getAllBuses);
router.get('/:origin/:destination', BusController.getBusesByRoute);
router.get('/:id',BusController.getBusById);

export default router;
