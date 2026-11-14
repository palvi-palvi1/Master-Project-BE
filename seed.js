
import XLSX from "xlsx";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Bus from "./models/BusModel.js";
import City from "./models/LocationModel.js";

dotenv.config();

async function uploadExcelToDB() {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(
            process.env.MONGO_URI || process.env.MONGODB_URI
        );

        console.log("Connected to MongoDB!");

        // Read bus Excel file
        const busWorkbook = XLSX.readFile("./data/Bus_Data.xlsx");
        const busSheet = busWorkbook.Sheets[busWorkbook.SheetNames[0]];
        const busData = XLSX.utils.sheet_to_json(busSheet);

        // Read location Excel file
        const cityWorkbook = XLSX.readFile("./data/Locations_Data.xlsx");
        const citySheet = cityWorkbook.Sheets[cityWorkbook.SheetNames[0]];
        const rawCityData = XLSX.utils.sheet_to_json(citySheet);

        const cityData = rawCityData.map((row) => ({
            ID: Number(row.id),
            City: String(row.city).trim(),
            Lon: Number(row.lon),
            Lat: Number(row.lat)
        }));
        console.log("Bus records:", busData.length);
        console.log("City records:", cityData.length);
        console.log("First city:", cityData[0]);

        if (busData.length === 0 || cityData.length === 0) {
            throw new Error("One or both Excel files contain no records.");
        }

        // Clear existing records
        await Bus.deleteMany({});
        await City.deleteMany({});

        // Insert records
        await Bus.insertMany(busData);
        await City.insertMany(cityData);

        console.log("Bus records saved:", await Bus.countDocuments());
        console.log("City records saved:", await City.countDocuments());

    } catch (err) {
        console.error("Database insertion failed:", err);
    } finally {
        await mongoose.disconnect();
    }
}

uploadExcelToDB();
