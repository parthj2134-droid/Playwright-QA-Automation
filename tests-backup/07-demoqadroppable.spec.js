
import { test, expect } from '@playwright/test';

// TEST 1: Simple Droppable
test('DemoQA Droppable - Simple Drop Test', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    const draggable = page.locator('#draggable');
    const droppable = page.locator('#simpleDropContainer #droppable');

    await expect(droppable).toHaveText('Drop Here');

    await draggable.scrollIntoViewIfNeeded();
    await droppable.scrollIntoViewIfNeeded();

    const source = await draggable.boundingBox();
    const target = await droppable.boundingBox();

    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    await expect(droppable).toHaveText('Dropped!');

    console.log('Simple Droppable Test Passed!');
});


// TEST 2: Accept Droppable
test('DemoQA Droppable - Accept Test', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    // Open Accept tab
    await page.locator('#droppableExample-tab-accept').click();

    // Locate Acceptable box
    const acceptable = page.locator('#acceptable');

    // Locate Not Acceptable box using text
    const notAcceptable = page.locator('.drag-box').filter({
        hasText: 'Not Acceptable'
    });

    // Correct drop target
    const droppable = page.locator('#acceptDropContainer .drop-box');

    await expect(droppable).toHaveText('Drop here');

    // TEST A: Not Acceptable
    await notAcceptable.scrollIntoViewIfNeeded();
    await droppable.scrollIntoViewIfNeeded();

    let source = await notAcceptable.boundingBox();
    let target = await droppable.boundingBox();

    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    await expect(droppable).toHaveText('Drop here');

    console.log('Not Acceptable Drop Rejected Successfully!');

    // TEST B: Acceptable
    source = await acceptable.boundingBox();
    target = await droppable.boundingBox();

    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    await expect(droppable).toHaveText('Dropped!');

    console.log('Acceptable Drop Successful!');
});






test('DemoQA Droppable - Prevent Propagation Not Greedy Test', async ({ page }) => {

    // Step 1: Open page
    await page.goto('https://demoqa.com/droppable');

    // Step 2: Open Prevent Propagation tab
    await page.locator('#droppableExample-tab-preventPropogation').click();

    // Step 3: Locate draggable and inner drop box
    const draggable = page.locator('#dragBox');
    const innerDrop = page.locator('#notGreedyInnerDropBox');

    // Step 4: Locate outer drop box
    const outerDrop = page.locator('#notGreedyDropBox');

    // Step 5: Scroll elements into view
    await draggable.scrollIntoViewIfNeeded();
    await innerDrop.scrollIntoViewIfNeeded();

    // Step 6: Get positions
    const source = await draggable.boundingBox();
    const target = await innerDrop.boundingBox();

    // Step 7: Drag and drop
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    // Step 8: Verify inner and outer drop events
    await expect(innerDrop).toContainText('Dropped!');
    await expect(outerDrop).toContainText('Dropped!');

    console.log('Not Greedy Propagation Test Passed!');

});










test('DemoQA Droppable - Prevent Propagation Greedy Test', async ({ page }) => {

    // Step 1: Open page
    await page.goto('https://demoqa.com/droppable');

    // Step 2: Open Prevent Propagation tab
    await page.locator('#droppableExample-tab-preventPropogation').click();

    // Step 3: Locate draggable box
    const draggable = page.locator('#dragBox');

    // Step 4: Locate Greedy inner and outer boxes
    const innerDrop = page.locator('#greedyDropBoxInner');
    const outerDrop = page.locator('#greedyDropBox');

    // Step 5: Scroll into view
    await draggable.scrollIntoViewIfNeeded();
    await innerDrop.scrollIntoViewIfNeeded();

    // Step 6: Get positions
    const source = await draggable.boundingBox();
    const target = await innerDrop.boundingBox();

    // Step 7: Move mouse to draggable
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 8: Hold mouse
    await page.mouse.down();

    // Step 9: Drag to inner drop box
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    // Step 10: Release mouse
    await page.mouse.up();

    // Step 11: Verify inner box received drop
    await expect(innerDrop).toContainText('Dropped!');

    // Step 12: Verify outer box did not receive drop
   // Verify outer box's own text did not change
await expect(
    outerDrop.locator(':scope > p')
).toHaveText('Outer droppable');

    console.log('Greedy Propagation Test Passed!');

});





test('DemoQA Droppable - Revert Draggable Test', async ({ page }) => {

    // Step 1: Open page
    await page.goto('https://demoqa.com/droppable');

    // Step 2: Open Revert Draggable tab
    await page.locator('#droppableExample-tab-revertable').click();

    // Step 3: Locate draggable boxes and drop target
    const willRevert = page.locator('#revertable');
    const notRevert = page.locator('#notRevertable');
    const droppable = page.locator('#revertableDropContainer #droppable');

    // Step 4: Scroll elements into view
    await willRevert.scrollIntoViewIfNeeded();
    await droppable.scrollIntoViewIfNeeded();

    // TEST A: Will Revert

    // Get original position
    const originalPosition = await willRevert.boundingBox();

    let source = await willRevert.boundingBox();
    let target = await droppable.boundingBox();

    // Drag and drop
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    // Verify it returns to original position
    await expect.poll(async () => {
        const current = await willRevert.boundingBox();

        return Math.abs(current.x - originalPosition.x) < 2 &&
               Math.abs(current.y - originalPosition.y) < 2;
    }).toBe(true);

    console.log('Will Revert Test Passed!');

    // TEST B: Not Revert

    await notRevert.scrollIntoViewIfNeeded();

    // Get original position
    const notRevertOriginal = await notRevert.boundingBox();

    source = await notRevert.boundingBox();
    target = await droppable.boundingBox();

    // Drag and drop
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    // Verify it does not return to original position
    await expect.poll(async () => {
        const current = await notRevert.boundingBox();

        return Math.abs(current.x - notRevertOriginal.x) > 5 ||
               Math.abs(current.y - notRevertOriginal.y) > 5;
    }).toBe(true);

    console.log('Not Revert Test Passed!');

});
