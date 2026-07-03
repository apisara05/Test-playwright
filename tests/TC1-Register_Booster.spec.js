import { test, expect } from '@playwright/test';//สมัครสมาชิก Booster

test.describe('Register - UC1', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://fly-up.app/register');
    });

    test('TC1_001 - Required fields validation', async ({ page }) => {


        // ไม่กรอกข้อมูลใด ๆ
        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await page.locator('div').filter({ hasText: 'กรุณากรอกข้อมูลให้ครบถ้วน' }).nth(3);

    });

    test('TC1_002 - Duplicate email', async ({ page }) => {


        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`apisara449samboonruang@gmail.com`);
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        await page.getByRole('checkbox').check();

        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(page.getByText('อีเมลนี้มีการใช้งานในระบบแล้ว')).toBeVisible();

    });


    test('TC1_003 - Invalid password format', async ({ page }) => {


        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`apisara449samboonruang@gmail.com`);

        // รหัสผ่านไม่ผ่านเงื่อนไข
        await page.locator('input[name="password"]').fill('passwacd4ord');
        await page.locator('input[name="confirmPassword"]').fill('passwacd4orpd');

        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(
            page.getByText(
                'รหัสผ่านต้องมีความยาวอย่างน้อย 8 ตัวอักษร และประกอบด้วยตัวเลขและอักขระพิเศษ'
            )
        ).toBeVisible();

    });
});