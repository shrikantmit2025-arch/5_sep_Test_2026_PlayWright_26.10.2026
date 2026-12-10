import { test, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";
import { PDFParse } from "pdf-parse";

test("Test1 file download ", async ({ page }) => { 
    
    await page.goto("https://the-internet.herokuapp.com/download");

    //await page.locator('//a[contains(text(),"cover-letter-generic.pdf")]').click();

    //await page.pause();

    const [downloadpdf] = await Promise.all([
        page.waitForEvent('download'),
        
        //await page.locator('//a[contains(text(),"cover-letter-generic.pdf")]').click()
        page.getByRole('link', { name: 'cover-letter-generic.pdf' }).click()

    ]);

    console.log("file downlaod started ");

    const filename1 = downloadpdf.suggestedFilename(); 

    console.log("download file:", filename1);
    await page.waitForTimeout(1000);

    // file download one folder

    await downloadpdf.saveAs(path.join("fileDownload", filename1));

}); 


test("Test2 download file handling", async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/download");

    const [downloadPdf] = await promises.all([
        page.waitForEvent('download'),
        page.locator('//a[contains(text(),"resume-finance.pdf")]').click();
    ]);

    console.log('Pfd Fiel download');

    const filename1 = downloadPdf.suggestedFilename();
    console.log("Donload file_name:", filename1);

    // create path
    // ,"foldername",filedownload)
    const downloadpath = path.join(process.cwd(), "fileDownload", filename1);

    //
    await downloadPdf.saveAs(downloadpath);

    await expect(fs.existsSync(downloadpath)).toBeTruthy();

    // read the file

    const testdata = fs.readFile(downloadpath);

    //pdf parse pdf to text conversion pdf-parser function 
    const fileconvert = new PDFParse({ data: testdata });

    const result = await fileconvert.getText();

    // validate

    expect(result.total).toBe();

    const expectedstring = "Columbia University ";
    expect(result.test).toContain('Columbia University');

    console.log("heading validated ");
    await parse.destroy();// stop validation 
    console.log("pdf validatin completed");

});

test("Test3 file upload", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/upload");

    /*cosnt[uploadFile] = await Promise.all([
        page.waitForEvent('')

    ])*/
    const filePath = path.join(__dirname, "../fileDownload/cover-letter-generic.pdf");
    console.log(process.cwd());                                //direct path दे सकते है 
    await page.locator('//input[@id="file-upload"]').setInputFiles("filePath");
    await page.locator('#file-submit').click();
    await expect(page.locator('h3')).toHaveText("file upload");
 });