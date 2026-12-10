import { test, expect } from "@playwright/test";
test("test 1 Broken link", async ({ page }) => {
    
    console.log("test start ");
    await page.goto("https://www.netflix.com/in/");

    const totalLink =  page.locator('//a');

    const totallinkAre = await totalLink.count(); // 62 link 

    let brokenLink = 0;
    let validLink = 0;
    let skipeLinks = 0;

    for (let i = 0; i <= totallinkAre; i++) {
        const url = await totalLink.nth(i).getAttribute("href");
        const text = await totalLink.nth(i).textContent();

        const linkText = text ? text.trim() : "notext";

        console.log(url);
        console.log(linkText);
        console.log("***************************************");
        
        if (!url || url.startsWith('javascript') || url.startsWith('#')) {

            console.log(`skiped link ${url} |Text:${linkText}`);
        }
        skipeLinks++;
        continue;
        try {

            // convert relative url into absolate url 
            const fullUrl = new url(url, page.url()).tostring();

            // }
            // catch (e) {
            const report = await fetch(fullUrl);
            const startsCode = ResponseException.startsWith();
            if (startsCode == 400) {

                console.log(`${startsCode}: BrokenLink : ${fullUrl} : ${linkText}`);
                brokenLink++;
            }
            console.log(`${startsCode}: validLink:-> ${fullUrl} ${linkText}`);

            validLink++;
        } catch (error) {
            console.log(`unable to access ${url}||  ${linkText}|| ${error.message} `);
            brokenLink++;
            
        };

    }

});





test.only("Broken Links", async ({ page }) => {

    console.log("Test started");

    // Step 1: Navigate to the Facebook application
    await page.goto("https://www.netflix.com/in/");

    // Step 2: Locate all anchor (a) tags on the page
    const linkLocators = page.locator("a");

    // Step 3: Count the total number of links
    const totalLinks = await linkLocators.count();

    console.log(`Total Links Found: ${totalLinks}`);

    // Step 4: Initialize counters
    let brokenLinks = 0;
    let validLinks = 0;
    let skippedLinks = 0;

    // Step 5: Iterate through all links
    for (let i = 0; i < totalLinks; i++) {

        // Get the href attribute of the current link
        const url = await linkLocators.nth(i).getAttribute("href");

        // Get the visible text of the current link
        const text = await linkLocators.nth(i).textContent();

        // Remove leading and trailing spaces
        const linkText = text ? text.trim() : "No Text";

        // Step 6: Skip empty, JavaScript, and anchor-only links
        if (
            !url ||
            url.startsWith("javascript:") ||
            url.startsWith("#") ||
            url.startsWith("mailto:") ||
            url.startsWith("tel:")
        ) {
            console.log(`Skipped Link: ${url} | Text: ${linkText}`);
            skippedLinks++;
            continue;
        }

        try {

            // Step 7: Convert relative URLs into absolute URLs
            const fullURL = new URL(url, page.url());

            // Step 8: Send an HTTP GET request to check the link
            const response = await fetch(fullURL);

            // Step 9: Get the HTTP response status code
            const statusCode = response.status;

            // Step 10: Validate the response status code
            if (statusCode >= 400) {

                console.log(
                    `${statusCode}: Broken Link --> ${fullURL} | ${linkText}`
                );

                brokenLinks++;
            }
            else {

                console.log(
                    `${statusCode}: Valid Link --> ${fullURL} | ${linkText}`
                );

                validLinks++;
            }
        }
        catch (error) {

            // Handle network errors or invalid URLs
            console.log(
                `Unable to access: ${url} | ${linkText} | ${error.message}`
            );

            brokenLinks++;
        }
    }

    // Step 11: Display the final broken link report
    console.log("========== Links Report ==========");

    console.log(`Total Links Found: ${totalLinks}`);
    console.log(`Valid Links: ${validLinks}`);
    console.log(`Broken Links: ${brokenLinks}`);
    console.log(`Skipped Links: ${skippedLinks}`);

});
