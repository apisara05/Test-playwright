import { test, expect } from '@playwright/test';

test.describe('Register - UC11', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://fly-up.app/register');
    });
    test('UC11_001 - register success (Pioneer)', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`${Date.now()}@webmail.npru.ac.th`);
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        await page.getByRole('checkbox').check();
        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

    });
    test('UC11_002 - no role selected', async ({ page }) => {
        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`${Date.now()}@webmail.npru.ac.th`);
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(page.getByText('กรุณาเลือกบทบาท')).toBeVisible();
    });

    test('UC11_003 - missing required fields', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        // ❌ ไม่กรอก email

        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(page.getByText('กรุณากรอกข้อมูลให้ครบถ้วน')).toBeVisible();
    });
    test('UC11_004 - password mismatch', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`${Date.now()}@webmail.npru.ac.th`);
        await page.locator('input[name="phone"]').fill('0633209493');

        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('654321Aa');

        await page.getByRole('checkbox').check();
        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(page.getByText('รหัสผ่านไม่ตรงกัน')).toBeVisible();
    });
    test('UC11_005 - duplicate email', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill('apisara449samboonruang@gmail.com');
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        await page.getByRole('checkbox').check();
        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await page.waitForSelector('text=อีเมลนี้ถูกลงทะเบียนแล้ว', { timeout: 10000 });
        await expect(page.getByText('อีเมลนี้ถูกลงทะเบียนแล้ว')).toBeVisible();
    });
    test('UC11_006 - invalid institution email', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`${Date.now()}@webmail.npru.ac.th`);
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        await page.getByRole('checkbox').check();

        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();
        await page.waitForSelector('text=ไม่รองรับมหาลัยนี้', { timeout: 10000 });
        await expect(page.getByText('ไม่รองรับมหาลัยนี้')).toBeVisible();
    });
    test('UC11_007 - terms not accepted', async ({ page }) => {
        await page.getByText('Pioneerผู้สร้างโปรเจกต์').click();

        await page.locator('input[name="first_name"]').fill('Apisara');
        await page.locator('input[name="last_name"]').fill('Samboonruang');
        await page.locator('input[name="email"]').fill(`test${Date.now()}@mail.com`);
        await page.locator('input[name="phone"]').fill('0633209493');
        await page.locator('input[name="password"]').fill('Apisara_za11');
        await page.locator('input[name="confirmPassword"]').fill('Apisara_za11');

        // ❌ ไม่ check checkbox
        await page.getByRole('button', { name: 'สร้างบัญชี' }).click();

        await expect(page.getByText('กรุณายอมรับข้อกำหนดและเงื่อนไข')).toBeVisible();
    });
});