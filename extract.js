import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import XLSX from 'xlsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to the Excel file
const excelPath = path.resolve(__dirname, 'src/final.xlsx');
const outputPath = path.resolve(__dirname, 'src/data.json');

console.log('Reading Excel file from:', excelPath);

try {
  if (!fs.existsSync(excelPath)) {
    console.error('Error: Excel file does not exist at', excelPath);
    process.exit(1);
  }

  const workbook = XLSX.readFile(excelPath);
  const result = {};

  console.log('\n--- Excel sheets found: ---');
  workbook.SheetNames.forEach((sheetName, index) => {
    console.log(`${index + 1}. ${sheetName}`);
    
    // Parse sheet to JSON
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
    result[sheetName] = data;

    if (data.length > 0) {
      console.log(`   Rows: ${data.length}`);
      const cleanKeys = Object.keys(data[0]).map(k => String(k).replace(/[\r\n]+/g, ' ').trim());
      console.log('   Columns/Headers:', cleanKeys);
      
      const cleanSample = {};
      Object.keys(data[0]).forEach(k => {
        const cleanK = String(k).replace(/[\r\n]+/g, ' ').trim();
        const val = data[0][k];
        cleanSample[cleanK] = typeof val === 'string' 
          ? val.replace(/[\r\n]+/g, ' ').trim().substring(0, 60) + (val.length > 60 ? '...' : '') 
          : val;
      });
      console.log('   Sample Row 1:', cleanSample);
    } else {
      console.log('   (Empty sheet)');
    }
  });

  // Ensure output directory exists
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write JSON output
  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
  console.log(`\nSuccessfully exported data to: ${outputPath}`);

} catch (error) {
  console.error('Error parsing Excel file:', error);
  process.exit(1);
}
