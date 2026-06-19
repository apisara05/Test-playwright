import { test, expect } from '@playwright/test';//ลงทุนในโปรเจกต์
test.describe('UC4 - Invest Project', () => {

    test.beforeEach(async ({ page }) => {
        // สมมติว่า login แล้ว
        await page.goto('https://fly-up.app/projects/visionaid-ai-20/invest');
    });

    async function openInvestModal(page) {
        await expect(page.getByText('ลงทุนในโปรเจกต์นี้')).toBeVisible();
        await expect(page.getByText('กรุณากรอกจำนวนเงินที่ต้องการลงทุน')).toBeVisible();
        await expect(page.getByText('สัญญาการลงทุน')).toBeVisible();
    }

    test('Success - Invest project', async ({ page }) => {
        await openInvestModal(page);

        // กรอกจำนวนเงิน
        const amount = 1000;
        await page.locator('input[name="amount"]').fill(String(amount));

        // คำนวณ
        const fee = amount * 0.05;
        const vat = fee * 0.07;
        const total = amount + fee + vat;

        // ตรวจสอบผลลัพธ์
        await expect(page.getByText(String(fee))).toBeVisible();
        await expect(page.getByText(String(vat))).toBeVisible();
        await expect(page.getByText(String(total))).toBeVisible();

        // ไปหน้าชำระเงิน
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();
        await expect(page.getByText('QR Code')).toBeVisible();

        // อัปโหลดสลิป
        await page.setInputFiles('input[type="file"]', 'tests/assets/slip.png');

        // ยืนยัน
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();
        await expect(page.getByText('ยืนยันการลงทุน')).toBeVisible();

        await page.getByRole('button', { name: 'ยืนยันการลงทุน' }).click();

        // ตรวจสอบสำเร็จ
        await expect(page.getByText('การลงทุนสำเร็จ')).toBeVisible();
        await expect(page.getByText('เลขที่อ้างอิง')).toBeVisible();
        await expect(page.getByRole('button', { name: 'ดาวน์โหลดสัญญา' })).toBeVisible();
    });

    test('Validation - Amount less than minimum', async ({ page }) => {
        await openInvestModal(page);

        await page.locator('input[name="amount"]').fill('50');
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();

        await expect(page.getByText('จำนวนเงินขั้นต่ำ')).toBeVisible();
    });

    test('Validation - Amount exceeds limit', async ({ page }) => {
        await openInvestModal(page);

        await page.locator('input[name="amount"]').fill('10000000');
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();

        await expect(page.getByText('เกินวงเงิน')).toBeVisible();
    });

    test('Flow - Cancel investment', async ({ page }) => {
        await openInvestModal(page);

        await page.locator('input[name="amount"]').fill('1000');

        // ยกเลิก
        await page.goBack();

        await expect(page.getByText('การลงทุนสำเร็จ')).not.toBeVisible();
    });

    test('Validation - No slip upload', async ({ page }) => {
        await openInvestModal(page);

        await page.locator('input[name="amount"]').fill('1000');
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();

        // ไม่อัปโหลดสลิป
        await page.getByRole('button', { name: 'ดำเนินการชำระเงิน' }).click();

        await expect(page.getByText('กรุณาแนบสลิป')).toBeVisible();
    });

});