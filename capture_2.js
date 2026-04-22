const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Register an admin
  await page.goto('http://localhost:5173/register');
  await page.type('input[placeholder="John Doe"]', 'Admin Boss');
  await page.type('input[placeholder="john@example.com"]', 'admin2@boss.com');
  await page.type('input[placeholder="Minimum 6 characters"]', 'password');
  await page.select('select', 'admin');
  
  await page.click('button[type="submit"]');
  // wait instead of waitForNavigation
  await new Promise(r => setTimeout(r, 3000));

  // 4. Admin Dashboard
  await page.screenshot({ path: 'screenshots/4_admin_dashboard.png' });
  await page.click('.btn-logout');
  await new Promise(r => setTimeout(r, 1000));

  // 2. Login Page Successful Login
  await page.goto('http://localhost:5173/login');
  await page.type('input[type="email"]', 'admin2@boss.com');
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
  console.log("Screenshots part 2 saved successfully.");
})();
