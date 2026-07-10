// import { test, expect } from '@playwright/test';// จัดการการร้องเรียน
// test('TS-UC17-001 & 002 & 003: ตรวจสอบการจัดการ Ticket ร้องเรียนในแบบต่างๆ', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });
//     await page.goto('/admin/complaints/404');
//     // Scenario 1: Refund เคส
//     await page.click('#action-refund-btn');
//     await expect(page.locator('.complaint-status')).toHaveText('ดำเนินการแล้ว (Refunded)');
// });
