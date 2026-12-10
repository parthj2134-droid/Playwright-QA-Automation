
import { test } from '@playwright/test';

test('Inspect DemoQA Accept Tab Elements', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    // Open Accept tab
    await page.locator('#droppableExample-tab-accept').click();

    // Inspect draggable elements
    const dragBoxes = await page.locator('.drag-box').evaluateAll(elements =>
        elements.map(element => ({
            id: element.id,
            text: element.innerText,
            className: element.className,
            visible: element.getBoundingClientRect().width > 0,
            html: element.outerHTML
        }))
    );

    console.log('DRAG BOX DETAILS:', dragBoxes);

});
