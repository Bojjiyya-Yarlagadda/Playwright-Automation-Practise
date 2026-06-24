/*
css -Cascading Style Sheet 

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

*/



import {test,expect, Locator} from '@playwright/test';

test('verify csslocators',async ({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');

    //tag with id 
    const HomePage_SearchBox:Locator = page.locator('input#small-searchterms');
    await expect(HomePage_SearchBox).toBeVisible();
    await  HomePage_SearchBox.fill("T-shirts");
    await page.waitForTimeout(2000);

})