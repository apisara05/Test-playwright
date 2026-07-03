import { test, expect } from '@playwright/test';//รับเงินหลังจากโหวต milestone

test.describe('UC11: รับเงินหลังจากโหวต milestone', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://fly-up.app');
    });
    test('TS-UC11-001: ตรวจสอบการกดขอรับเงินทุนสำเร็จเมื่อผลโหวต Milestone "ผ่าน" เกณฑ์ (Positive)', async ({ page }) => {
        await page.goto('/milestone/vote-result/1?status=passed');
        await page.click('#claim-funds-btn');
        await expect(page.locator('.milestone-status')).toHaveText('Completed');
    });

    test('TS-UC11-002: ตรวจสอบการรับเงินทุนกรณี ผลโหวตจากนักลงทุน "ไม่ผ่าน" เกณฑ์ (Negative)', async ({ page }) => {
        await page.goto('/milestone/vote-result/1?status=failed');
        await expect(page.locator('#claim-funds-btn')).toBeDisabled();
        await expect(page.locator('.hold-message')).toContainText('ระบบระงับการจ่ายเงิน และแจ้งให้ Pioneer แก้ไขงานหรือชี้แจงเพิ่มเติม');
    });

    test('TS-UC11-003: ตรวจสอบการกดรับเงินทุนกรณี คะแนนโหวตยังไม่ครบตามกำหนดเวลา (Negative)', async ({ page }) => {
        await page.goto('/milestone/vote-result/1?voting=active');
        await page.click('#claim-funds-btn');
        await expect(page.locator('.error-toast')).toHaveText('กรุณารอจนกว่าจะสิ้นสุดระยะเวลาการโหวต');
    });
});