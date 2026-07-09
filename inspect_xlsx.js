import XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const excelPath = path.resolve(__dirname, 'src/final.xlsx');

try {
  const workbook = XLSX.readFile(excelPath);
  console.log('Sheet Names:', workbook.SheetNames);
  
  workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
    console.log(`\nSheet: ${sheetName}`);
    console.log(`Rows: ${data.length}`);
    if (data.length > 0) {
      console.log('Columns:', Object.keys(data[0]));
      console.log('Sample Row:', JSON.stringify(data[0], null, 2));
    }
  });
} catch (error) {
  console.error('Error reading excel:', error);
}
