const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('./Utils/APiUtils');

 let webContext;
 
let response;
test.beforeAll( async({browser})=>
{
   const email = "poonamsatpute02@gmail.com";
   const context = await browser.newContext();
    const page = await context.newPage();
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Mynaukari1!");
   await page.locator("#login").click();
   //await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   await context.storageState({path:'state.json'});

   webContext=await browser.newContext({storageState:'state.json'});
 
})
 
test('@Web Client App login', async () => {
   //js file- Login js, DashboardPage
   const email = "rahulshettyacademy";
   const productName = 'zara coat 3';
   const page=await webContext.newPage();
   const products = page.locator(".card-body");
   
   await page.goto("https://rahulshettyacademy.com/client/");
   //await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
})