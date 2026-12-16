export const envConfig = {
  baseURL: process.env.BASE_URL || 'https://automationexercise.com',
  testTimeout: 60000,
  expectTimeout: 10000,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  reportFolder: 'reports',
};
