
import {test,expect, Locator} from '@playwright/test'
/* 
test('Verify logo',async({page})=>{
    await page.goto('https://playwright.dev/docs/locators');
    //const logo:Locator = page.getByAltText("Playwright logo");
    //await expect(logo).toBeVisible();
  //  await expect(page.getByText("Welcome to our store")).toBeVisible();

  const logo = page.getByAltText("Playwright logo").first();
await expect(logo).toBeVisible();
 
}) */


//==============================getByText()==================================

//when to use getBYText locator --when we do not have any non interactive elements but
//  text is available then we can utilise this locator 
/*
// Exact text
page.getByText('Login')

// Partial text
page.getByText('Log')

// Regex
page.getByText(/Login/)

// Case-insensitive regex
page.getByText(/login/i)

// Starts with Login
page.getByText(/^Login/)

// Ends with Login
page.getByText(/Login$/)

// Contains Login anywhere
page.getByText(/.*Login.*/


/*
test('verify getByText Loactor',async ({page})=>{

       await page.goto('https://playwright.dev/');

      // const text:Locator=page.getByText('Built for AI agents');
      // await expect(text).toBeVisible();

       await expect(page.getByText('Built for AI agents')).toBeVisible(); //full string 
       // await expect(page.getByText('Built for AI agents')).toBeVisible(); //partial

    

    /*await expect(
    //page.getByText('AI agents')).toBeVisible();

}) 
*/
//=============================getByRole()====================================
/*

test('Verify getBYROle locators',async ({page})=>{
 await page.goto('https://demowebshop.tricentis.com/');

 const Registar_Homepageurl:Locator=await page.getByRole('link',{name:'Register'});
 Registar_Homepageurl.click();

 await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');



}) */
/*
//============================getBYLabel()=====================================
//type --- is deprecated ............

test('verify getByLabel() Locator',async ({page})=>{
 await page.goto("https://demowebshop.tricentis.com/") ;

 const Registar_Homepageurl:Locator=await page.getByRole('link',{name:'Register'});
 Registar_Homepageurl.click();

 await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');


 await page.getByLabel('First name:').fill("Bojjiyya");
 await page.getByLabel('Last name:').fill('QA');
 await page.getByLabel('Email:').fill('abc@gmail.com');

 //==========================getByPlaceholders===========================



})
*/

/*
//==========================getByPlaceholders===========================

test('verify getByLabel() Locator',async ({page})=>{
 await page.goto("https://demowebshop.tricentis.com/") ;

 const Registar_Homepageurl:Locator=await page.getByRole('link',{name:'Register'});
 Registar_Homepageurl.click();

 await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');


 await page.getByLabel('First name:').fill("Bojjiyya");
 await page.getByLabel('Last name:').fill('QA');
 await page.getByLabel('Email:').fill('abc@gmail.com');

 //await page.getByPlaceholder('Search store').fill('Apple Macbook ');
 //await page.getByRole('text',{name:'Search store'}).fill('Apple');
  //await page.getByRole('textbox').fill('Apple');
  //await page.getByRole('textbox', { name: 'Search store' }).fill('Apple');
 await page.locator('#small-searchterms').fill('Apple');
 
}
)
*/
/*
//======================getByTitle()=================================================
// when to use is when the element has a meaningful attribute 
test('Verify getByTitle',async ({page})=>{
await page.goto('file:///E:/Target_2027_SDET/PlayWright/Resources/app.html');

 const Homepage_Link_Locator:Locator=page.getByTitle('Home page link');
 await expect(Homepage_Link_Locator).toHaveText('Home');
  await Homepage_Link_Locator.click();


  await expect(page.getByTitle('HyperText Markup Language')).toHaveText('HTML');


})
*/

//=================getByTestId()===================================================

test('Verify getByTitle',async ({page})=>{
await page.goto('file:///E:/Target_2027_SDET/PlayWright/Resources/app.html');

//change in playwright,.config.ts --->
//just add after trace:'on-first-retry'
//add this -->testIdAttribute :'data-pw'

await expect(page.getByTestId('profile-name')).toHaveText('John Doew ');


})


//if you want to open the html like  in a real webpage then 
//How to setup a local server
//create a html file --->add to the project ===>app.html
//                               and then right click on the file ===>run in live server 
 //                              (marketplace --- search for liveserver ... install and then restart)