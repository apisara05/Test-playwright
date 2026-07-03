import { test, expect } from '@playwright/test';//โอนกำไร

test.describe('UC10: โอนกำไร', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://fly-up.app');
    });
    test('TS-UC10-001: ตรวจสอบการโอนกำไรสุทธิก้อนรวมเข้าแพลตฟอร์มสำเร็จ ยอดเงินถูกต้อง (Positive)', async ({ page }) => {
        await page.goto('/pioneer/transfer-profit');
        await page.fill('#profit-amount', '25000');
        await page.click('#confirm-transfer');
        await expect(page.locator('.noti-status')).toBeVisible(); // ตรวจสอบ Notification ส่งหา Booster
    });

    test('TS-UC10-002: ตรวจสอบการโอนกำไรกรณี ยอดเงินโอนจริงไม่ตรงกับยอดที่ระบุในระบบ (Negative)', async ({ page }) => {
        await page.goto('/pioneer/transfer-profit');
        await page.fill('#profit-amount', '50000'); // ระบบคำนวณจริงต้องเป็นอีกยอด
        await page.click('#confirm-transfer');
        await expect(page.locator('.error-validation')).toHaveText('ระบบไม่อนุมัติธุรกรรมและแจ้งให้โอนใหม่');
    });
});