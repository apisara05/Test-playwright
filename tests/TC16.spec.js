// import { test, expect } from '@playwright/test';// ระงับโปรเจกต์ที่ผิดกฎ

// test('TS-UC16-001: ตรวจสอบการระงับโปรเจกต์ที่ทำผิดกฎการแพลตฟอร์ม (Positive)', async ({ page }) => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });
//     await page.goto('/admin/projects/99');
//     await page.click('#suspend-project-btn');
//     await expect(page.locator('.project-badge')).toHaveText('Suspended');
// });

// test('TS-UC16-002: ตรวจสอบการปลดแบนโปรเจกต์กรณี ยื่นอุทธรณ์สำเร็จ (Positive)', async ({ page }) => {
//     await page.goto('/admin/projects/99');
//     await page.click('#activate-project-btn');
//     await expect(page.locator('.project-badge')).toHaveText('Active');
// });