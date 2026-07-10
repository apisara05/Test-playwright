// import { test, expect } from '@playwright/test';//ส่งคำร้องเรียน

// test('UC7: ส่งคำร้องเรียน', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });

//     test('TS-UC7-001: ตรวจสอบการส่งคำร้องเรียนสำเร็จเมื่อกรอกข้อมูลและแนบหลักฐานครบถ้วน (Positive)', async ({ page }) => {
//         await page.fill('#report-title', 'พบการทุจริตในโปรเจกต์');
//         await page.fill('#report-details', 'รายละเอียดข้อมูลหลักฐาน...');
//         await page.setInputFiles('#evidence-file', 'tests/fixtures/evidence.pdf');
//         await page.click('#submit-report');
//         await expect(page.locator('.ticket-id')).toBeVisible();
//         await expect(page.locator('.success-msg')).toContainText('ขอบคุณ');
//     });

//     test('TS-UC7-002: ตรวจสอบการส่งคำร้องเรียนกรณี กรอกข้อมูลไม่ครบถ้วนในช่องที่จำเป็น (Negative)', async ({ page }) => {
//         await page.click('#submit-report');
//         await expect(page.locator('.required-alert')).toHaveText('กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบก่อนส่ง');
//     });
// });