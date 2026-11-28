const { test, expect } = require('@playwright/test');
const ExcelJs = require('exceljs');

async function writeExcel(searchText, replaceText, change, filePath) {
  const workbook = new ExcelJs.Workbook();

  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet('Sheet1');
  const output = await readExcel(worksheet, searchText)
  //Change name:
  // const cell = worksheet.getCell(output.row, output.column);
  //Change price:
  const cell = worksheet.getCell(output.row + change.rowChange, output.column + change.colChange);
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

test('Upload-download excel validation', async ({ page }) => {
  const filePath = "D:/Descargas/download.xlsx"
  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')
  const textSearch = "Mango";
  const updatedValue = '999';
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#downloadButton').click();
  const download = await downloadPromise;
  // 1. Guardar el archivo descargado
  await download.saveAs(filePath);
  // 2. Modificar el Excel con tu función
  await writeExcel(textSearch, updatedValue, { rowChange: 0, colChange: 2 }, filePath);
  // 3. Seleccionar el input y subir el fichero
  const fileInput = page.locator('#fileinput');
  await fileInput.setInputFiles(filePath);
  // 4. Disparar AMBOS eventos (input y change) para forzar al framework de la web a procesarlo
  await fileInput.dispatchEvent('input');
  await fileInput.dispatchEvent('change');
  // 5. Esperar a que el loader desaparezca (aumentamos un poco el timeout por seguridad si es necesario)
  const loader = page.locator('div.loader');
  await expect(loader).toBeHidden({ timeout: 15000 });
// 6. Validar directamente por el texto del toast de éxito
  const toast =  page.locator('div.Toastify__toast-body').last();; // Pon aquí el texto real que veas
  await expect(toast).toBeVisible();

  const textLocator = page.getByText(textSearch)
  const desiredRow = await page.getByRole('row').filter({has: textLocator})
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updatedValue);
  // 7. Pausa final para ver el 999 en la tabla
  
  // await page.pause();
})


// test('Upload-download excel validation', async ({ page }) => {
//   const filePath = "D:/Descargas/download.xlsx"
//   await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')
//   const downloadPromise = page.waitForEvent('download');
//   await page.locator('#downloadButton').click();
//   const download = await downloadPromise;

//   // Especifica dónde quieres guardarlo de forma segura
//   await download.saveAs(filePath);
//   writeExcel("Mango", 999, { rowChange: 0, colChange: 2 }, filePath);
//   await page.locator('#fileinput').click();
//   // This next step works only if browser has input type = file:
//   //<input type="file" id="fileinput" accept=".xlsx,.xlx" class="upload">
//   await page.locator('#fileinput').setInputFiles(filePath);
//   const toast = page.locator('div.Toastify__toast-body');

//   // Por ejemplo, para esperar a que aparezca y validar su texto:
//   await expect(toast).toBeVisible();
//   await page.pause()

// })

// test('Upload-download excel validation', async ({ page }) => {
//   const filePath = "D:/Descargas/download.xlsx"
//   await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')
  
//   const downloadPromise = page.waitForEvent('download');
//   await page.locator('#downloadButton').click();
//   const download = await downloadPromise;

//   // 1. Guardar el archivo descargado
//   await download.saveAs(filePath);
  
//   // 2. Modificar el Excel con tu función
//   writeExcel("Mango", 999, { rowChange: 0, colChange: 2 }, filePath);

//   // 3. Asignar el fichero y disparar el evento change
//   const fileInput = page.locator('#fileinput');
//   await fileInput.setInputFiles(filePath);
//   await fileInput.dispatchEvent('change');

//   // 4. Esperar a que aparezca y luego DESAPAREZCA el loader (indicando que terminó de procesar)
//   const loader = page.locator('div.loader');
//   await expect(loader).toBeHidden(); // O también: await loader.waitFor({ state: 'hidden' });

//   // 5. Esperar a que aparezca el toast de éxito
//   const toast = page.locator('div.Toastify__toast-body');
//   await expect(toast).toBeVisible();

//   // 6. Ahora sí, el test se pausará con la tabla completamente cargada y el 999 visible
//   await page.pause();
// })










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

