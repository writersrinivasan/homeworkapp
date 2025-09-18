const puppeteer = require('puppeteer');

(async () => {
  console.log('Starting End-to-End Tests');
  
  // Launch the browser
  const browser = await puppeteer.launch({
    headless: false, // Set to true for CI environments
    slowMo: 100 // Slow down Puppeteer operations to see what's happening
  });
  
  const page = await browser.newPage();
  
  try {
    // Test 1: Navigate to the app
    console.log('Test 1: Navigate to the app');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle0' });
    console.log('✅ App loaded successfully');
    
    // Test 2: Register a new user
    console.log('Test 2: Register a new user');
    await page.waitForSelector('text/Don\'t have an account? Register');
    await page.click('text/Don\'t have an account? Register');
    
    // Fill in registration form
    const testEmail = `test${Date.now()}@example.com`;
    await page.waitForSelector('input[placeholder="Name"]');
    await page.type('input[placeholder="Name"]', 'E2E Test User');
    await page.type('input[placeholder="Email"]', testEmail);
    await page.type('input[placeholder="Password"]', 'password123');
    
    // Submit the form and wait for navigation
    await Promise.all([
      page.click('button:contains("Register")'),
      page.waitForNavigation({ waitUntil: 'networkidle0' })
    ]);
    
    // Verify registration succeeded by checking if we're on the home screen
    const homeScreenElement = await page.$('text/Welcome to Homework App');
    console.log(homeScreenElement ? '✅ Registration successful' : '❌ Registration failed');
    
    // Test 3: Logout and login again
    console.log('Test 3: Logout and login again');
    await page.click('text/Logout');
    
    // Login with the newly created user
    await page.waitForSelector('input[placeholder="Email"]');
    await page.type('input[placeholder="Email"]', testEmail);
    await page.type('input[placeholder="Password"]', 'password123');
    
    // Submit login form
    await Promise.all([
      page.click('button:contains("Login")'),
      page.waitForNavigation({ waitUntil: 'networkidle0' })
    ]);
    
    // Verify login succeeded
    const homeScreenAfterLogin = await page.$('text/Welcome to Homework App');
    console.log(homeScreenAfterLogin ? '✅ Login successful' : '❌ Login failed');
    
    console.log('All tests completed successfully! 🎉');
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    await browser.close();
  }
})();
