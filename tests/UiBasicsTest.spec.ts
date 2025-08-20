const {test,expect}=require("@playwright/test")
test('Browser Context Playwright test', async ({browser})=>
{
    // chrome - plugins/ cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title())
    await page.locator('#username').fill("Rahulshetty");
    await page.locator('[type=password]').fill("12345667");
    await page.locator('#signInBtn').click();
});

test('Page Playwright test', async ({page})=>
{
    await page.goto("https://google.com");
     console.log(await page.title());
      await expect(page).toHaveTitle("Google");
      
});


test("Browser context playwright test", async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();

    const singinBtn=page.locator('#signInBtn');
    const uname=page.locator('#username');

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await uname.fill("Rahulshetty");
    await page.locator('[type=password]').fill("learning");
    await singinBtn.click();

    //to get text
    console.log(await page.locator("div[style*='block']").textContent());
    await expect(page.locator("div[style*='block']")).toContainText("Incorrect");

    //to put text
    await uname.fill("");
    await uname.fill("rahulshettyacademy");
    await singinBtn.click();

    //to get text
    await console.log(await page.locator(".card-body a").nth(0).textContent());
    await console.log(await page.locator(".card-body a").first().textContent());
    await console.log(await page.locator(".card-body a").last().textContent());


}
)


test("UI Control",  async({browser})=>{



  const context=await browser.newContext();
    const page=await context.newPage();

  //to click radio button
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();


  //to select dropdown
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  console.log(await page.locator(".radiotextsty").last().isChecked());
  const dropdown= page.locator("select.form-control");
  await  dropdown.selectOption("consult");


  //to check and uncheck checkbox
  await page.locator("#terms").click();
  await expect( page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect (await page.locator("#terms").isChecked()).toBeFalsy();
  

  //to check text is blinking or not
  const link=page.locator(".blinkingText")
  await expect(link).toHaveAttribute("class","blinkingText");


  //Handeling a child window
 const documentLink = page.locator("[href*='documents-request']");
  const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
     console.log(await page.locator("#username").inputValue());
   
    await page.pause();
    
})



test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "rahulshettyacademy";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await page.locator("#username").fill(email);
   await page.locator("#password").fill("learning");
   await page.locator("#signInBtn").click();
   //await page.waitForLoadState('networkidle');
   await page.locator(".card-body a").first().waitFor();
   const titles = await page.locator(".card-body a").allTextContents();
   console.log(titles); 
 
})