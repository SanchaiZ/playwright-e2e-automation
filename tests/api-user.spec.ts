import { test, expect } from '@playwright/test';

test.describe('API Integration Validation', () => {
    test('[TC_API_001] ตรวจสอบสถานะและโครงสร้างข้อมูลจาก REST API', async ({ request }) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

        // เช็ก HTTP Status Code 200
        expect(response.status()).toBe(200);

        // เช็ก JSON Body และโครงสร้างข้อมูล
        const body = await response.json();
        expect(body.id).toBe(1);
        expect(body).toHaveProperty('email');
        expect(body.address).toHaveProperty('city');
    });
});