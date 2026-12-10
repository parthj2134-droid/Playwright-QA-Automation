import { test, expect } from '@playwright/test';
test('Inspect Cursor Style Elements', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const elements = await page.locator('[role="tabpanel"] *').evaluateAll(els =>
        els.map(el => ({
            id: el.id,
            className: el.className,
            text: el.innerText?.trim(),
            html: el.outerHTML.substring(0, 250)
        })).filter(el => el.text)
    );

    console.log('CURSOR STYLE ELEMENTS:', elements);
});


// TEST 2: X Axis Restricted
test('DemoQA Draggable - X Axis Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Axis Restricted'
    }).click();

    const draggable = page.locator('#restrictedX');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    console.log('X Initial Position:', initialPosition);

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 150,
        initialPosition.y + 50,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('X Final Position:', finalPosition);

    expect(finalPosition.x).not.toBe(initialPosition.x);

    expect(Math.abs(finalPosition.y - initialPosition.y))
        .toBeLessThanOrEqual(2);

    console.log('X Axis Test Passed!');
});


// TEST 3: Y Axis Restricted
test('DemoQA Draggable - Y Axis Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Axis Restricted'
    }).click();

    const draggable = page.locator('#restrictedY');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    console.log('Y Initial Position:', initialPosition);

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 50,
        initialPosition.y + 150,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('Y Final Position:', finalPosition);

    expect(finalPosition.y).not.toBe(initialPosition.y);

    expect(Math.abs(finalPosition.x - initialPosition.x))
        .toBeLessThanOrEqual(2);

    console.log('Y Axis Test Passed!');
});


// TEST 4: Container Restricted
test('DemoQA Draggable - Container Restricted Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Container Restricted'
    }).click();

    // Locate draggable element using its visible text
    const draggable = page.getByText(
        "I'm contained within the box",
        { exact: true }
    );

    await expect(draggable).toBeVisible();

    // Get actual parent container
    const container = draggable.locator('..');

    const containerBox = await container.boundingBox();
    const initialPosition = await draggable.boundingBox();

    console.log('Container Position:', containerBox);
    console.log('Initial Position:', initialPosition);

    // Drag towards right and down
    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('Final Position:', finalPosition);

    // Verify draggable moved
    expect(finalPosition.x).toBeGreaterThan(initialPosition.x);

    // Verify it remains within its parent container
    expect(finalPosition.x).toBeGreaterThanOrEqual(containerBox.x - 2);
    expect(finalPosition.y).toBeGreaterThanOrEqual(containerBox.y - 2);

    expect(finalPosition.x + finalPosition.width)
        .toBeLessThanOrEqual(containerBox.x + containerBox.width + 2);

    expect(finalPosition.y + finalPosition.height)
        .toBeLessThanOrEqual(containerBox.y + containerBox.height + 2);

    console.log('Container Restricted Test Passed!');
});





// TEST 5: Cursor Style - Center
test('DemoQA Draggable - Cursor Center Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorCenter');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Center Test Passed!');
});


// TEST 6: Cursor Style - Top
test('DemoQA Draggable - Cursor Top Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorTopLeft');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Top Test Passed!');
});


// TEST 7: Cursor Style - Bottom
test('DemoQA Draggable - Cursor Bottom Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorBottom');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Bottom Test Passed!');
});
