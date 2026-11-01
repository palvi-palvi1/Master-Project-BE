import Bus from "../models/BusModel.js";


const getAllBuses = async (req, res, next) => {
    try {
        const { origin, destination } = req.query;


        let query = {};
        if (origin) {
            query.origin = origin;
        }

        if (destination) {
            query.destination = destination;
        }

        const buses = await Bus.find(query)
        res.status(200).json(buses);
    } catch (err) {
        next(err);

    }
}

const getBusById = async (req, res, next) => {
    try {
        const bus = await Bus.findById(req.params.id);
        if (!bus)
            return res.status(404).json({message: "Bus not Found!"})
        res.status(200).json(bus)
    } catch (err) {
        next(err);
    }
};

export default { getAllBuses, getBusById}