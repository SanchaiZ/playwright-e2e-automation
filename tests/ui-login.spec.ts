import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication Flow', () => {
    test('[TC_AUTH_001] Login สำเร็จด้วยบัญชีมาตรฐาน', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        // ตรวจสอบว่าเข้าสู่หน้า Inventory สำเร็จ
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('[TC_AUTH_002] Login ไม่สำเร็จเมื่อรหัสผ่านผิด', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'wrong_password');

        // 1. ดึงข้อความจริงที่หน้าเว็บแสดงออกมาเก็บใส่ตัวแปร
        const actualErrorText = await loginPage.errorMessage.innerText();
        console.log('ข้อความ Error ที่ได้กลับมาคือ:', actualErrorText);

        // ตรวจสอบข้อความ Error แจ้งเตือน
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });
});