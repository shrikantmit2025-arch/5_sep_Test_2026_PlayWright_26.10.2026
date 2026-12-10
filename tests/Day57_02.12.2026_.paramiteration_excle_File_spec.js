// import { test } from "@playwright/test";
// //import xlsx1 from "xlsx";
// import * as XLSX from "xlsx";

// // Read Excel workbook
// //import read from "../TestData/testfile.xlsx"
// const workbook = XLSX.readFile("TestData/testfile.xlsx"
//     //"/Users/ranjeetkendre/Desktop/5_Sep_2026_Playwright_Batch/5SepPlaywright/TestData/testData.xlsx"
// );

// // Access the required worksheet
// const sheet1 = workbook.Sheets["testData"];
// //const sheet = workbook.Sheets["DiffData"];

// // Convert Excel worksheet data into JSON
// //const testData = XLSX.utils.sheet_to_json(sheet);

// const testdata = XLSX.utils.sheet_to_json(sheet1);

// for (const data of testdata) { 

//     test(`verify Emplouyee-${data.EmpName}`, async ({ page }) => {

//         console.log("Employee name :", data.EmpName);
//         console.log("Employee age  : ", data.EmpAge);
//         console.log("Employee salary :", data.EmpSalary);
        
//     });


// }

const x = 10;
{
    let x = 20; 
    console.log(x);
}
console.log(x);
const a = null;
console.log(".............................................");
console.log(typeof a);
console.log(a);
console.log(".............................................");

let a1; 
console.log(typeof a1);
console.log(a1);

let str = "JavsScript palywright testing ";

let word = "";
let result = " ";

for (let i = 0; i <str.length; i++) {
    
    if (i <str.length && str[i] !== " ") {
        word = str[i] + word;
        
    }
    else {

        result = result + word + " ";
        word = "";
    }

} console.log(result);