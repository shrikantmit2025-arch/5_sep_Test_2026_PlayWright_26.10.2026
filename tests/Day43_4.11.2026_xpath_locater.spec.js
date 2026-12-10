import { test, expect } from '@playwright/test';

test('Test  Xpath1,2 using Attribute and it value and text() labe', async ({ page }) => {
    await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
    
    // 1test using xpath using attribute id,name,type etc.  idenfi

    // syntax: //tagname['Xpath'] 
    //or 
    /* tagname[@atributename='vaue']
     1. // tagname[@id='value']   
     2. // tagname[@name='value]
     3. // tagname[@type='value']*/
    await page.locator('//input[@id="email"]').fill('admin@admin.com');
    await page.locator('//input[@id="password"]').fill('admin123');
    await page.locator('//button[@id="submitLoginBtn"]').click();

      
    //2. xpath by text -> test using xpath By text tab हो ते है h1,h2, lable ,hedline text() 
    //  syntax-> //tagname[text(),'value']    
    //                     text() is functin name,  value = tag lable or text   
    // जहा atribute कम होते है वाह हम 
    await page.locator('//a[text()="Home"]').click();
});

test('Test xpath3 using tag[contains (test(),"with_lable_name"])', async ({ page }) => {
    await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
    
    //3. x path by Contains text syntax - // tagname[contains(text(),"value")]
    // cotains() function मे दो value होती है सेपरेट बी , comma से 
    await page.locator('//input[@id="email"]').fill('admin@admin.com');
    await page.locator('//input[@id="password"]').fill('admin123');

    //इसमें xpath उसिका लेसकते है| text contains है जे से button के ऊपर वाले टेक्स्ट
    // यह partial मैच करता है पूरा text नहीं भी रातो भी match मारता है 
    // example   
    // हमने अगर hafe भी value  लिया तो भी यह xpath match करेगा contains के बजेसे 
    // यह काम करेगा जहा tag मे की value होगी text  
    // जहा पर tag use करता है lable वह यह काम करेगा  <tagName_starting >lable</tagName_Ending>
    
    //await page.locator('//button[contains(.,"Submit")]').click(); or
   // await page.locator('//button[contains(text(),"Submit")]').click(); 
   // XPath contains(text(), ...) is fragile
//text() only looks at the first text node
    

    await page.locator('(//button[contains(text(),"Submit")])[1]').click();
 
});

test('Test xpath4 using //tagName[contains (@atribute,"value partial or full देना अगर partial नहीं दिखाता one ओ one तभ full use करे  "]);', async ({ page }) => {
    await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
    
    //4. x path by Contains  Attribute syntax - // tagname[contains(@attribute,"value")]
    //  cotains(@attribute,"value") function मे दो value होती है or seprate , comma से
    
    //  xpath with attribute and value 
    await page.locator('//input[@id="email"]').fill('admin@admin.com');
    await page.locator('//input[@id="password"]').fill('admin123');

    //इसमें xpath उसिका लेसकते है|tag attribute मे है contains attribute value हमे 
    // partialy match कारनी है तो    
    // यह partial मैच करता है पूरी value नहीं भी हो रही तोभी match करेगा अगर मैच time same other 
    // है तो पूरी value लेना 
    // example   
    // <बटन> login new </बटन>  हमने अगर login इतना भी text लिया तो भी यह xpath match करेगा
    // this काम करेगा जहा tag मे lebale होगा button, span , head line h1,h2,h3,a ancar tag, list 
    // जहा पर tag use करता है lable वह यह काम करेगा  <tagName_starting >lable</tagName_Ending>
    
   // await page.locator('//button[contains(text(),"submitLoginBtn")]').click();
    //
    // 4.  xapath by Contains Attribute and it value(partial match पूरी value नहीं भी दी तो भी मैच करेगा ) 
    await page.locator('//button[contains(@id ,"submitLoginBtn")]');
  
});




