import XLSX from 'xlsx';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Bus from './models/BusModel.js';

dotenv.config();

async function uploadExcelToDB() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI);
        console.log('Connected to MongoDB successfully!');

        const workbook = XLSX.readFile('./data/Bus_Data.xlsx');
        const sheetName = workbook.SheetNames[0];
        const jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

        await Bus.insertMany(jsonData);
        console.log('Successfully saved all records to MongoDB!');

        process.exit(0);
    } catch (err) {
        console.error('Database insertion failed:', err);
        process.exit(1);
    }
}

uploadExcelToDB();