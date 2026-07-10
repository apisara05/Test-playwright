// import { test, expect } from '@playwright/test';//อนุมัติการสมัครเป็น Pioneer

// test('TS-UC14-001: ตรวจสอบการกดอนุมัติการสมัครเป็น Pioneer (Positive)', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });
//     await page.goto('/admin/pioneer-applications/5');
//     await page.click('#approve-application-btn');
//     await expect(page.locator('.pioneer-status')).toHaveText('Pioneer');
// });

// test('TS-UC14-002 & 003: ตรวจสอบกรณี เอกสารแนบไม่ชัดเจน หรือ ขาดคุณสมบัติ (Negative)', async ({ page }) => {
//     await page.goto('/admin/pioneer-applications/6');
//     await page.click('#reject-application-btn');
//     await page.fill('#reject-reason', 'เอกสารไม่สมบูรณ์/ขาดคุณสมบัติหลัก');
//     await page.click('#confirm-reject');
//     await expect(page.locator('.application-state')).toHaveText('Rejected');
// });