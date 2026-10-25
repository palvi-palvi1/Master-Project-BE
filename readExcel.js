import XLSX from 'xlsx';

const workbook = XLSX.readFile('./data/Bus_Data.xlsx');

const sheetName = workbook.SheetNames[0];

const worksheet = workbook.Sheets[sheetName];

const jsonData = XLSX.utils.sheet_to_json(worksheet);

console.log(jsonData);