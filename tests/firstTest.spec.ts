import {test, expect} from "@playwright/test";

test("Open browser and verify url", async ({ page}) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveURL("https://www.google.com");
})