/*
css -Cascading Style Sheet 
note : CSS allows us to navigate only from top to bottom 
       where as xpath we can navigate from top to bottom and bottom to top as well.
       
2 Types of CSS Locators:
1)Absolute 
2)relative

2)relative :
---> tag with id                     syntax: tag#id | tag is optional -- #id
---> tag with Class                  syntax: tag.class | tag is optional -- .class
---> tag with any other attribute    syntax: tag[attribute=value] | tag is optional -- [attribute=value]
---> tag with class and attribute    syntax: tag.class[attribute=value] | tag is optional -- .class[attribute=value]

In Playwright , in order to use css / xpath we do have a method called 'locator';
page.locator -------------> 
syntax : page.locator(css/xpath).

Verify uniqueness of the locator - 2 ways : 
1)Dev tools -- tagname#id 
2)selector HUb- tagname#id 


page.waitForTimeout(2000) ==>pausing the execution for some time 


1)Absolute CSS :  css will start from root 
=====================
https://testpages.eviltester.com/pages/basics/basic-web-page/

> symbol for navigating from one code to another 
*/



import {test,expect, Locator} from '@playwright/test';

test('verify csslocators',async ({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
/*
    //tag with id (#)
    const HomePage_SearchBox:Locator = page.locator('input#small-searchterms');
    await expect(HomePage_SearchBox).toBeVisible();
    await  HomePage_SearchBox.fill("T-shirts");
    await page.waitForTimeout(2000);
    */

    //tag with class(.)
    /* 
    const Homepage_SearchBar:Locator = page.locator('input.search-box-text')
     await expect(Homepage_SearchBar).toBeVisible();
    await  Homepage_SearchBar.fill("T-shirts");
    await page.waitForTimeout(2000);
    */
/*
    //tag with attribute 
     const HomePage_searchbox:Locator = page.locator("input[value='Search store']");
     await expect(HomePage_searchbox).toBeVisible();
     await HomePage_searchbox.fill('iphone');
     await page.waitForTimeout(2000);
*/
    //tag with class and attribute
    const Homepage_SearchBox=page.locator("input.search-box-text[value='Search store']");
     await expect(Homepage_SearchBox).toBeVisible();
     await Homepage_SearchBox.fill('iphone 2');
     await page.waitForTimeout(2000);




})