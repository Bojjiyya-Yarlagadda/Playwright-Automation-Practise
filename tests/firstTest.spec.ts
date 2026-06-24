import {test,expect} from "@playwright/test";

test("Verify the title of the page", async ({page})=>{
    
   //await page.goto("https://www.linkfields.com/");
   await page.goto("https://demowebshop.tricentis.com/");

   let pagetitle:string=await page.title();
    console.log("Title of the page ",pagetitle);

   //await expect(page).toHaveTitle("My Shop");

   //Global IT Services & Solutions | Linkfields Innovations
   
   // await expect(page).toHaveTitle("Global IT Services & Solutions | Linkfields Innovations");
       await expect(page).toHaveTitle("Demo Web Shop");
/*
    let url:string= await page.url();
    console.log("Url of the given website",url);


    await expect(page).toHaveURL(/linkfields/);*/
})