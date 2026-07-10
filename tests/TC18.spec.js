// import { test, expect } from '@playwright/test';// อนุมัติโปรเจกต์

// test('TS-UC18-001: ตรวจสอบการอนุมัติโปรเจกต์ที่มีเนื้อหาผ่านเกณฑ์ (Positive)', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//         await page.click('#approve-project');
//         await expect(page.locator('.review-status')).toHaveText('Active');
//     });

//     test('TS-UC18-002: ตรวจสอบการปฏิเสธโปรเจกต์กรณี เนื้อหาผิดกฎหมายหรือมีความเสี่ยงสูง (Negative)', async ({ page }) => {
//         await page.goto('/admin/review-projects/13');
//         await page.click('#reject-project');
//         await page.fill('#reject-comment', 'เนื้อหามีความเสี่ยงสูง');
//         await page.click('#submit-reject');
//         await expect(page.locator('.review-status')).toHaveText('Rejected');
//     });
// });
