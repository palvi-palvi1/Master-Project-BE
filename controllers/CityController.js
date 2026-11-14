import City from "../models/CityModel.js";

const getAllCities = async (req, res, next) => {
    try {
        const cities = await City.find();
        res.status(200).json(cities);
    } catch (err) {
        next(err);
    }
};

const getCityById = async (req, res, next) => {
    try {
        const city = await City.findOne({ ID: Number(req.params.id) });

        if (!city) {
            return res.status(404).json({ message: "City not found" });
        }

        res.status(200).json(city);
    } catch (err) {
        next(err);
    }
};

const getRouteCoordinates = async (req, res, next) => {
    try {
        const { steps } = req.body;

        if (!Array.isArray(steps) || !steps.length) {
            return res.status(400).json({ message: "Steps array is required" });
        }

        const allCities = await City.find();

        const normalize = (val) =>
            String(val ?? "")
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]/g, "");

        const coordinates = [];

        steps.forEach((step) => {
            const key = normalize(step);
            const match = allCities.find(
                (c) =>
                    String(c.ID ?? c.id) === String(step).trim() ||
                    normalize(c.City ?? c.city) === key
            );

            if (match) {
                const lat = Number(match.Lat ?? match.lat);
                const lon = Number(match.Lon ?? match.lon);

                if (Number.isFinite(lat) && Number.isFinite(lon)) {
                    coordinates.push({
                        id: match.ID ?? match.id,
                        name: match.City ?? match.city,
                        lat,
                        lon
                    });
                }
            }
        });

        res.status(200).json(coordinates);
    } catch (err) {
        next(err);
    }
};

export default { getAllCities, getCityById, getRouteCoordinates };
