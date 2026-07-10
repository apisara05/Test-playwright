// import { test, expect } from '@playwright/test';//

// test.describe('UC6: ลงทุนโปรเจกต์', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });


//     test('TS-UC6-001: ตรวจสอบการลงทุนโปรเจกต์สำเร็จ ผ่านบัตรเครดิต (Positive)', async ({ page }) => {
//         await page.click('#payment-credit-card');
//         await page.click('#confirm-invest');
//         await expect(page.locator('.success-banner')).toContainText('การลงทุนสำเร็จ');
//         await expect(page.locator('#total-funded')).toContainText('ยอดระดมทุนรวมเพิ่มขึ้น');
//     });

//     test('TS-UC6-002: ตรวจสอบการลงทุนโปรเจกต์สำเร็จ ผ่านการโอนเงินธนาคาร/พร้อมเพย์ (Positive)', async ({ page }) => {
//         await page.click('#payment-promptpay');
//         await page.setInputFiles('#slip-upload', 'tests/fixtures/slip.jpg');
//         await expect(page.locator('.success-banner')).toContainText('การลงทุนสำเร็จ');
//     });

//     test('TS-UC6-003: ตรวจสอบการลงทุนกรณี วงเงินไม่พอหรือตัดบัตรไม่ผ่าน (Negative)', async ({ page }) => {
//         await page.click('#payment-declined-card'); // บัตรจำลองที่ตั้งค่าให้ตัดเงินไม่ผ่าน
//         await page.click('#confirm-invest');
//         await expect(page.locator('.payment-error')).toHaveText('การชำระเงินล้มเหลว กรุณาตรวจสอบวงเงินหรือลองใหม่อีกครั้ง');
//     });
// });