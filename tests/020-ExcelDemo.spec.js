const { test, expect } = require('@playwright/test');
const ExcelJs = require('exceljs');

test('Excel demo', async () => {

async function writeExcel(searchText, replaceText, change, filePath) {
  const workbook = new ExcelJs.Workbook();
  
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet('Sheet1');
  const output = await readExcel(worksheet, searchText)
  //Change name:
  // const cell = worksheet.getCell(output.row, output.column);
  //Change price:
  const cell = worksheet.getCell(output.row+change.rowChange, output.column+change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);

}

async function readExcel(worksheet, searchText) {
  let output = { row: -1, column: -1 };
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output.row = rowNumber;
        output.column = colNumber;
      }

    })

  })
  return output;
}

writeExcel("New Text", 999,{rowChange:0,colChange:2}, "./Data/excel-download.xlsx");
// Command to run: node tests/020-ExcelDemo.spec.js

});








// async function excelTest(){

// test('Leer datos de archivo Excel', async () => {
//   const workbook = new ExcelJs.Workbook();
//   await workbook.xlsx.readFile('./Data/excel-download.xlsx');
//   const worksheet = workbook.getWorksheet('Sheet1');
//   worksheet.eachRow((row, rowNumber) => {
//     row.eachCell((cell, colNumber) => {
//       // if (cell.value === 'Apple') {
//         console.log(cell.value);
//         console.log('\n');
//       // }

//     });

//   });
//   const cell = worksheet.getCell(3,2);
//   cell.value = "Diego"
//   await workbook.xlsx.writeFile('./Data/excel-download.xlsx');

// });

// // }

// // excelTest();

