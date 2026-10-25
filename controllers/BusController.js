import Bus from "../models/BusModel.js";

const createBus = async (req, res, next) => {
    try {
        const newBus = new Bus({
            origin: req.body.origin,
            destination: req.body.destination,
            operatorName: req.body.operatorName,
            operatorType: req.body.operatorType,
            departureTime: req.body.departureTime,
            arrivalTime: req.body.arrivalTime,
            fare: req.body.fare,
            distanceKm: req.body.distanceKm,
            travelTime: req.body.travelTime,
            road: req.body.road,
            busType: req.body.busType,
        });
        await newBus.save();
        res.status(201).json(newBus);
    } catch (err) {
        next(err);
    }
}

const getAllBuses = async (req, res, next) => {
    try {
        const buses = await Bus.find({});
        res.status(200).json(buses);
    } catch (err) {
        next(err);
    }
}

const getBusById = async (req, res, next) => {
    try {
        const bus = await Bus.findById(req.params.id);
        if (!bus)
            return res.status(404).json({message: "Bus not Found"})
        res.status(200).json(bus)
    } catch (err) {
        next(err);
    }
};

export default {createBus, getAllBuses, getBusById}