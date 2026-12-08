import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Authentication Flow', () => {
    test('[TC_AUTH_001] Login สำเร็จด้วยบัญชีมาตรฐาน', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('[TC_AUTH_002] Login ไม่สำเร็จเมื่อรหัสผ่านผิด', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'wrong_password');

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });

    test('[TC_AUTH_003] Logout ออกจากระบบสำเร็จ', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);

        // กดเปิดเมนูและเลือก Logout
        await inventoryPage.logout();

        // ตรวจสอบว่ากลับมาที่หน้า Login และปุ่ม Login กลับมาแสดงผล
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(loginPage.loginButton).toBeVisible();
    });
});