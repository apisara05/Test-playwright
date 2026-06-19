import { test, expect } from '@playwright/test';// จัดการการร้องเรียน
test.beforeEach(async ({ page }) => {
    await page.goto('https://fly-up.app/register');
});
// UC17: จัดการการร้องเรียน
test('TC-UC17-001: ตรวจสอบเรื่องร้องเรียนและอนุมัติการคืนเงินสำเร็จ (Positive)', async ({ page }) => {
    await page.goto('/admin/tickets');
    await walletPage.ticketRow.first().click();
    await walletPage.refundBtn.click();
    await expect(walletPage.ticketStatus).toHaveText('Closed & Refunded');
});