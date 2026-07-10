// import { test, expect } from '@playwright/test';//ตอบแชท

// test.describe('Admin Backoffice Operations', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });

//     // UC12 ตอบแชท
//     test('TS-UC12-001: ตรวจสอบการพิมพ์ตอบกลับสำเร็จ (Positive)', async ({ page }) => {
//         await page.goto('/admin/chats/customer-1');
//         await page.fill('#admin-chat-input', 'รับทราบค่ะ ทีมงานกำลังตรวจสอบให้');
//         await page.click('#admin-send-btn');
//         await expect(page.locator('.chat-status')).toHaveText('ตอบแล้ว');
//     });

//     test('TS-UC12-002: ตรวจสอบการส่งแชทกรณี ไฟล์นามสกุลไม่ถูกต้อง (Negative)', async ({ page }) => {
//         await page.goto('/admin/chats/customer-1');
//         await page.setInputFiles('#chat-attachment', 'tests/fixtures/bad-file.exe');
//         await expect(page.locator('.modal-alert')).toContainText('นามสกุลไฟล์ไม่ถูกต้อง');
//     });
// });