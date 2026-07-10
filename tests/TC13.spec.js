// import { test, expect } from '@playwright/test';//โเปลี่ยนสถานะ ticket

// test('TS-UC13-001: ตรวจสอบการเปลี่ยนสถานะ Ticket ตาม Workflow ปกติ (Positive)', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });
//     await page.goto('/admin/tickets/101');
//     await page.selectOption('#ticket-status-select', 'Resolved');
//     await expect(page.locator('.timestamp-log')).toBeVisible();
// });

// test('TS-UC13-002: ตรวจสอบการเปลี่ยนสถานะ Ticket กรณี ข้ามขั้นตอนที่ระบบบังคับ (Negative)', async ({ page }) => {
//     await page.goto('/admin/tickets/101');
//     await page.selectOption('#ticket-status-select', 'Closed'); // โดยยังไม่ทำขั้นตอนก่อนหน้า
//     await expect(page.locator('.workflow-error')).toBeVisible();
// });