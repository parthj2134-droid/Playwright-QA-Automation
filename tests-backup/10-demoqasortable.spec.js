
import { test, expect } from '@playwright/test';

test('DemoQA Sortable List Test', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Verify heading
    await expect(
        page.getByRole('heading', { name: 'Sortable' })
    ).toBeVisible();

    // Step 3: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 4: Locate all list items
    const items = listTab.locator('.list-group-item');

    // Step 5: Verify list contains 6 items
    await expect(items).toHaveCount(6);

    // Step 6: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Order:', initialOrder);

    // Step 7: Locate One and Six inside List tab
    const firstItem = listTab.getByText('One', {
        exact: true
    });

    const lastItem = listTab.getByText('Six', {
        exact: true
    });

    // Step 8: Get element positions
    const source = await firstItem.boundingBox();
    const target = await lastItem.boundingBox();

    // Step 9: Verify elements exist
    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 10: Move mouse to One
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 11: Hold mouse button
    await page.mouse.down();

    // Step 12: Drag One towards Six
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height - 2,
        { steps: 25 }
    );

    // Step 13: Release mouse
    await page.mouse.up();

    // Step 14: Wait until order changes
    await expect.poll(
        async () => await items.allTextContents()
    ).not.toEqual(initialOrder);

    // Step 15: Get updated order
    const updatedOrder = await items.allTextContents();

    console.log('Updated Order:', updatedOrder);

    // Step 16: Verify first item is no longer One
    expect(updatedOrder[0]).not.toBe('One');

});





//import { test, expect } from '@playwright/test';

test('DemoQA Sortable - Move Six to First Position', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 3: Locate all items
    const items = listTab.locator('.list-group-item');

    // Step 4: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Order:', initialOrder);

    // Step 5: Locate Six and One
    const sourceItem = listTab.getByText('Six', {
        exact: true
    });

    const targetItem = listTab.getByText('One', {
        exact: true
    });

    // Step 6: Get positions
    const source = await sourceItem.boundingBox();
    const target = await targetItem.boundingBox();

    // Step 7: Verify positions exist
    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 8: Move mouse to Six
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 9: Hold mouse
    await page.mouse.down();

    // Step 10: Drag Six to One
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + 2,
        { steps: 25 }
    );

    // Step 11: Release mouse
    await page.mouse.up();

    // Step 12: Verify Six is first
    await expect.poll(
        async () => await items.allTextContents()
    ).toEqual([
        'Six',
        'One',
        'Two',
        'Three',
        'Four',
        'Five'
    ]);

    // Step 13: Print updated order
    const updatedOrder = await items.allTextContents();

    console.log('Updated Order:', updatedOrder);

    console.log('Six moved to first position successfully!');

});









test('DemoQA Sortable - Grid Drag and Drop Test', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Click Grid tab
    await page.getByRole('tab', { name: 'Grid' }).click();

    // Step 3: Locate Grid tab panel
    const gridTab = page.getByRole('tabpanel', {
        name: 'Grid'
    });

    // Step 4: Locate all grid items
    const items = gridTab.locator('.list-group-item');

    // Step 5: Verify 9 items
    await expect(items).toHaveCount(9);

    // Step 6: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Grid Order:', initialOrder);

    // Step 7: Locate One and Nine
    const sourceItem = gridTab.getByText('One', {
        exact: true
    });

    const targetItem = gridTab.getByText('Nine', {
        exact: true
    });

    // Step 8: Get positions
    const source = await sourceItem.boundingBox();
    const target = await targetItem.boundingBox();

    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 9: Move mouse to One
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 10: Hold mouse
    await page.mouse.down();

    // Step 11: Drag One to Nine
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    // Step 12: Release mouse
    await page.mouse.up();

    // Step 13: Verify updated order
    await expect.poll(
        async () => await items.allTextContents()
    ).toEqual([
        'Two',
        'Three',
        'Four',
        'Five',
        'Six',
        'Seven',
        'Eight',
        'Nine',
        'One'
    ]);

    // Step 14: Print updated order
    console.log('Updated Grid Order:', await items.allTextContents());

    console.log('Grid Drag and Drop Successful!');

});
