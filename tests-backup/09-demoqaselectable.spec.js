
import { test, expect } from '@playwright/test';

test('DemoQA Selectable - List Selection Test', async ({ page }) => {

    // Step 1: Open Selectable page
    await page.goto('https://demoqa.com/selectable');

    // Step 2: Verify heading
    await expect(
        page.getByRole('heading', { name: 'Selectable' })
    ).toBeVisible();

    // Step 3: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 4: Locate items
    const one = listTab.getByText('Cras justo odio', {
        exact: true
    });

    const three = listTab.getByText('Morbi leo risus', {
        exact: true
    });

    // Step 5: Select first item
    await one.click();

    // Step 6: Verify first item selected
    await expect(one).toHaveClass(/active/);

    console.log('First item selected successfully!');

    // Step 7: Select third item
    await three.click();

    // Step 8: Verify third item selected
    await expect(three).toHaveClass(/active/);

    // Step 9: Verify first item is still selected
    await expect(one).toHaveClass(/active/);

    console.log('Multiple selection successful!');

    // Step 10: Deselect first item
    await one.click();

    // Step 11: Verify first item deselected
    await expect(one).not.toHaveClass(/active/);

    // Step 12: Verify third item still selected
    await expect(three).toHaveClass(/active/);

    console.log('Deselection successful!');

});






test('DemoQA Selectable - Grid Selection Test', async ({ page }) => {

    // Step 1: Open Selectable page
    await page.goto('https://demoqa.com/selectable');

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

    // Step 6: Locate One, Three and Five
    const one = gridTab.getByText('One', { exact: true });
    const three = gridTab.getByText('Three', { exact: true });
    const five = gridTab.getByText('Five', { exact: true });

    // Step 7: Select One
    await one.click();

    // Step 8: Select Three
    await three.click();

    // Step 9: Select Five
    await five.click();

    // Step 10: Verify all three selected
    await expect(one).toHaveClass(/active/);
    await expect(three).toHaveClass(/active/);
    await expect(five).toHaveClass(/active/);

    console.log('One, Three and Five selected successfully!');

    // Step 11: Deselect Three
    await three.click();

    // Step 12: Verify Three deselected
    await expect(three).not.toHaveClass(/active/);

    // Step 13: Verify One and Five remain selected
    await expect(one).toHaveClass(/active/);
    await expect(five).toHaveClass(/active/);

    console.log('Grid deselection successful!');

});

