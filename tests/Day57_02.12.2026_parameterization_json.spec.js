/*"
    Devloper : shriknat Gopnarayan
    Title    : Nested Data
*/
import { test, expect } from "@playwright/test";

import path from "../TestData/nesteddata_03.12.2026.json";

for (const category of ) {

    for(const product1 of category.product){

        test(`test ${product1}`, async ({ page}) => {
            console.log("category", category.categoriName);
            console.log("product:", product1);

    });
}
 }
