import { test, expect } from "@playwright/test";

test.describe("All API tests", () => {
  const baseURL = "https://practice.expandtesting.com/notes/api";
  // Simple Get request
  test(" My Notes - API Health Check ", async ({ request }) => {
    const resp = await request.get(
      "https://practice.expandtesting.com/notes/api/health-check",
    );

    console.log(resp.status());
    expect(resp.status()).toBe(200);
  });

  test(" My Notes - API - POST request", async ({ request }) => {
    const resp = await request.post(`${baseURL}/users/register`, {
        data:{
            name:'narendra',
            email:'narendra.modi@gmail.com',
            password: 'test.123'
        }
    });
    
    console.log(resp);
  });
});
