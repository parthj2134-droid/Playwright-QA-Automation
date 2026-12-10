
import { test, expect } from '@playwright/test';

// TEST 1: Increase Resizable Box Size
test('DemoQA Resizable - Increase Box Size Test', async ({ page }) => {

    await page.goto('https://demoqa.com/resizable');

    // Locate first resizable box
    const box = page.locator('#resizable');

    // Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Size:', initialSize);

    // Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Move mouse to handle
    await page.mouse.move(startX, startY);

    // Hold mouse
    await page.mouse.down();

    // Drag to increase size
    await page.mouse.move(
        startX + 100,
        startY + 80,
        { steps: 30 }
    );

    // Release mouse
    await page.mouse.up();

    // Verify width increased
    await expect.poll(async () => {
        return (await box.boundingBox()).width;
    }).toBeGreaterThan(initialSize.width);

    // Verify height increased
    await expect.poll(async () => {
        return (await box.boundingBox()).height;
    }).toBeGreaterThan(initialSize.height);

    // Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Size:', updatedSize);

    console.log('Resize Test Passed!');

});


// TEST 2: Maximum Size Limit
test('DemoQA Resizable - Maximum Size Limit Test', async ({ page }) => {

    await page.goto('https://demoqa.com/resizable');

    // Locate restricted resizable box
    const box = page.locator('#resizableBoxWithRestriction');

    // Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Width:', initialSize.width);
    console.log('Initial Height:', initialSize.height);

    // Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Move mouse to handle
    await page.mouse.move(startX, startY);

    // Hold mouse
    await page.mouse.down();

    // Drag beyond maximum size
    await page.mouse.move(
        startX + 500,
        startY + 250,
        { steps: 30 }
    );

    // Release mouse
    await page.mouse.up();

    // Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Width:', updatedSize.width);
    console.log('Updated Height:', updatedSize.height);

    // Verify maximum width
    expect(updatedSize.width).toBeLessThanOrEqual(500);

    // Verify maximum height
    expect(updatedSize.height).toBeLessThanOrEqual(300);

    console.log('Maximum Size Limit Test Passed!');

});








test('DemoQA Resizable - Minimum Size Limit Test', async ({ page }) => {

    // Step 1: Open Resizable page
    await page.goto('https://demoqa.com/resizable');

    // Step 2: Locate restricted box
    const box = page.locator('#resizableBoxWithRestriction');

    // Step 3: Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Step 4: Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Step 5: Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Size:', initialSize);

    // Step 6: Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Step 7: Move mouse to handle
    await page.mouse.move(startX, startY);

    // Step 8: Hold mouse
    await page.mouse.down();

    // Step 9: Drag towards upper-left
    await page.mouse.move(
        startX - 500,
        startY - 500,
        { steps: 30 }
    );

    // Step 10: Release mouse
    await page.mouse.up();

    // Step 11: Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Width:', updatedSize.width);
    console.log('Updated Height:', updatedSize.height);

    // Step 12: Verify minimum limits
    expect(updatedSize.width).toBeGreaterThanOrEqual(20);
    expect(updatedSize.height).toBeGreaterThanOrEqual(20);

    console.log('Minimum Size Limit Test Passed!');

});
