import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('End-to-End Purchase Transaction Flow', () => {
    test('[TC_E2E_001] ทำรายการสั่งซื้อสำเร็จตั้งแต่ Login จนถึงหน้ายืนยันคำสั่งซื้อ', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const checkoutPage = new CheckoutPage(page);

        // 1. เข้าสู่ระบบ
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);

        // 2. เลือกสินค้าลงตะกร้าและตรวจสอบตัวเลขแจ้งเตือนบนตะกร้า
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.goToCart();

        // 3. กรอกข้อมูลจัดส่งและกดยืนยันรายการ
        await checkoutPage.proceedToCheckout();
        await checkoutPage.fillShippingInfo('Sanchai', 'Dev', '10120');
        await checkoutPage.finishOrder();

        // 4. ตรวจสอบผลลัพธ์การทำรายการสำเร็จ
        await expect(page).toHaveURL(/.*checkout-complete.html/);
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });
});