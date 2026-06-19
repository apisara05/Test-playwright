import { test, expect } from '@playwright/test';//ค้นหาโปรเจกต์

test.describe('TC3 - Search Project', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://fly-up.app/');
    });
    test('TC3_005 - No project matches filter conditions', async ({ page }) => {


        // เลือกเงื่อนไขที่ไม่มีข้อมูล
        await page.getByRole('textbox', { name: 'หมวดหมู่' })
            .selectOption('invalid-category');

        // ตรวจสอบข้อความ
        await expect(
            page.getByText('ไม่พบโปรเจกต์')
        ).toBeVisible();

    });

});
