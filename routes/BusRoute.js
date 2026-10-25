import BusController from "../controllers/BusController.js";

import express from "express";
const router = express.Router();

router.post('/', BusController.createBus);
router.get('/',BusController.getAllBuses);
router.get('/:id',BusController.getBusById);

export default router;
