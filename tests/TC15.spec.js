// import { test, expect } from '@playwright/test';//อนุมัติปล่อยเงินตาม milestone

// test('TS-UC15-001: ตรวจสอบการอนุมัติปล่อยเงินเมื่อผลโหวตผ่าน (Positive)', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });
//     await page.goto('/admin/milestone-disbursements/2');
//     await page.click('#approve-payout-btn');
//     await expect(page.locator('.payout-status')).toHaveText('จ่ายเงินแล้ว');
// });

// test('TS-UC15-002: ตรวจสอบการตรวจสอบกรณี พบหลักฐานงานผิดปกติ (Negative)', async ({ page }) => {
//     await page.goto('/admin/milestone-disbursements/2');
//     await page.click('#suspend-payout-btn');
//     await expect(page.locator('.payout-status')).toHaveText('ระงับการจ่ายเงิน');
// });