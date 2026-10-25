import express from 'express';
import multer from 'multer';
import XLSX from 'xlsx';
import './config/db.js';
import Bus from './models/BusModel.js';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.post('/upload-excel', upload.single('excelFile'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a file' });
        }

        const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);


        await Bus.deleteMany({});
        await Bus.insertMany(jsonData);

        res.json({ success: true, data: jsonData });
    } catch (error) {
        res.status(500).json({ error: 'Failed to parse Excel file', details: error.message });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));