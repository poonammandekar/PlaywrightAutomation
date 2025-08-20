 const {test,expect}=require("@playwright/test")

test.only('Add to cart', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "poonamsatpute02@gmail.com";
   const productName = 'ADIDAS ORIGINAL';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Mynaukari1!");
   await page.locator("#login").click();
   //await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   const count=await products.count();

   for(let i=0;i<count;i++)
   {
    if(await products.nth(i).locator("b").textContent()===productName)
    {
       await  products.nth(i).locator("text= Add To Cart").click();
       break;
    }
   }

   console.log(count); 
 
   await page.pause();
})