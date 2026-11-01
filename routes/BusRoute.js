import BusController from "../controllers/BusController.js";

import express from "express";
const router = express.Router();

router.get('/',BusController.getAllBuses);
router.get('/:id',BusController.getBusById);

export default router;
