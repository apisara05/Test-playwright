// import { test, expect } from '@playwright/test';//คุยกับ Admin Support

// test.describe('UC8: คุยกับ Admin Support', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });

//     test('TS-UC8-001: ตรวจสอบการส่งข้อความ/แนบรูปภาพในแชทสำเร็จ ในเวลาทำการ (Positive)', async ({ page }) => {
//         await page.fill('#chat-input', 'สวัสดีครับ ต้องการสอบถามข้อมูล');
//         await page.click('#send-chat');
//         await expect(page.locator('.message-bubble').last()).toContainText('สวัสดีครับ');
//     });

//     test('TS-UC8-002: ตรวจสอบการส่งข้อความ ในนอกเวลาทำการ (Negative)', async ({ page }) => {
//         // โค้ดจำลองระบบนอกเวลาทำการ (ผ่านการเปลี่ยน Mock Time หรือ API Flags)
//         await page.fill('#chat-input', 'สอบถามครับ');
//         await page.click('#send-chat');
//         await expect(page.locator('.auto-reply')).toHaveText('ขณะนี้อยู่นอกเวลาทำการ กรุณาฝากข้อความไว้');
//     });
// });