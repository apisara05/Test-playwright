// import { test, expect } from '@playwright/test';

// test.describe('UC9: สร้างโปรเจกต์', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('https://fly-up.app');
//     });

//     test('TS-UC9-001: ตรวจสอบการสร้างโปรเจกต์สำเร็จเมื่อกรอกรายละเอียดครบถ้วน (Positive)', async ({ page }) => {
//         await page.fill('#proj-title', 'Smart Farming');
//         await page.fill('#proj-milestone', 'Milestone 1 Details');
//         await page.click('#btn-submit-project');
//         await expect(page.locator('.status-toast')).toHaveText('ส่งโปรเจกต์แล้ว');
//     });

//     test('TS-UC9-002: ตรวจสอบการสร้างโปรเจกต์กรณี กรอกข้อมูลไม่ครบถ้วน (Negative)', async ({ page }) => {
//         await page.click('#btn-submit-project');
//         await expect(page.locator('.error-input')).toHaveText('กรุณากรอกข้อมูล');
//     });

//     test('TS-UC9-003: ตรวจสอบกรณี จำนวนเงินใน Milestone รวมกันไม่สัมพันธ์กับเป้าหมายเงินทุน (Negative)', async ({ page }) => {
//         await page.fill('#target-budget', '100000');
//         await page.fill('#milestone-budget', '50000'); // ไม่เท่ากับ 100,000
//         await page.click('#btn-submit-project');
//         await expect(page.locator('.alert-warning')).toHaveText('ยอดรวมเงินทุนใน Milestone ต้องเท่ากับเป้าหมายเงินทุนรวม');
//     });

//     test('TS-UC9-004: ตรวจสอบการอัปโหลดไฟล์/รูปภาพกรณี ไฟล์มีขนาดใหญ่เกินไป (Negative)', async ({ page }) => {
//         await page.setInputFiles('#project-cover', 'tests/fixtures/over-size-file.zip');
//         await expect(page.locator('.upload-error')).toHaveText('ไฟล์มีขนาดใหญ่เกินไป');
//     });

//     test('TS-UC9-005: ตรวจสอบการเพิ่มสมาชิกทีมกรณี ไม่พบชื่อสมาชิกในระบบ (Negative)', async ({ page }) => {
//         await page.fill('#team-member-search', 'NoNameUserXYZ');
//         await page.click('#add-member-btn');
//         await expect(page.locator('.search-error')).toHaveText('ไม่พบผู้ใช้ในระบบ');
//     });
// });