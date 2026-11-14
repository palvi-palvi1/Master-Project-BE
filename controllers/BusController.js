import Bus from "../models/BusModel.js";


const getAllBuses = async (req, res, next) => {
    try {
        const { origin, destination } = req.query;

        let query = {};
        if (origin) {query.origin = origin;}

        if (destination) {query.destination = destination;}

        const buses = await Bus.find(query)
        res.status(200).json(buses);
    } catch (err) {
        next(err);

    }
}

const getBusesByRoute = async (req, res, next) => {
    try {
        const origin = req.params.origin;
        const destination = req.params.destination;

        const bus = await Bus.findOne({
            origin: origin,
            destination: destination
        });

        if (!bus) {
            return res.status(404).json({ message: "No bus found for this route!" });
        }

        res.status(200).json(bus);
    } catch (err) {
        next(err);
    }
};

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

export default { getAllBuses, getBusesByRoute ,getBusById}