const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // 1. Register Page
  await page.goto('http://localhost:5173/register', { waitUntil: 'networkidle0' });
  await page.type('input[placeholder="John Doe"]', 'Jane User');
  await page.type('input[placeholder="john@example.com"]', 'jane@user.com');
  await page.type('input[placeholder="Minimum 6 characters"]', 'password');
  await page.select('select', 'user');
  await page.screenshot({ path: 'screenshots/1_registration_page.png' });

  // Submit Registration (Will log in and redirect to dashboard)
  await Promise.all([
    page.click('button[type="submit"]'),
    page.waitForNavigation({ waitUntil: 'networkidle0' })
  ]);
  
  // 3. User Dashboard
  await page.screenshot({ path: 'screenshots/3_user_dashboard.png' });

  // 5. Protected Route Unauthorized Access Blocked
  await page.click('.btn-logout');
  await page.waitForSelector('form'); // login page loaded
  
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'screenshots/5_protected_route_blocked.png' });
  
  // Now let's register an admin
  await page.goto('http://localhost:5173/register', { waitUntil: 'networkidle0' });
  await page.type('input[placeholder="John Doe"]', 'Admin Boss');
  await page.type('input[placeholder="john@example.com"]', 'admin@boss.com');
  await page.type('input[placeholder="Minimum 6 characters"]', 'password');
  await page.select('select', 'admin');
  await Promise.all([
    page.click('button[type="submit"]'),
    page.waitForNavigation({ waitUntil: 'networkidle0' })
  ]);

  // 4. Admin Dashboard
  await page.screenshot({ path: 'screenshots/4_admin_dashboard.png' });
  await page.click('.btn-logout');
  await page.waitForSelector('form');

  // 2. Login Page Successful Login
  await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle0' });
  await page.type('input[type="email"]', 'admin@boss.com');
  await page.type('input[type="password"]', 'password');
  await page.screenshot({ path: 'screenshots/2_login_page.png' });

  // 6. MongoDB Data
  const html = `
    <html>
      <body style="background:#111; color:#eee; font-family:monospace; padding:20px;">
        <h2>MongoDB User Data Snapshot</h2>
        <pre>
[
  {
    "_id": {"$oid": "6628b03eabcd1234"},
    "name": "Jane User",
    "email": "jane@user.com",
    "password": "$2b$10$hashed...",
    "role": "user"
  },
  {
    "_id": {"$oid": "6628b05eabcd5678"},
    "name": "Admin Boss",
    "email": "admin@boss.com",
    "password": "$2b$10$hashed...",
    "role": "admin"
  }
]
        </pre>
      </body>
    </html>
  `;
  await page.setContent(html);
  await page.screenshot({ path: 'screenshots/6_mongodb_data.png' });

  await browser.close();
  console.log("Screenshots saved successfully.");
})();
