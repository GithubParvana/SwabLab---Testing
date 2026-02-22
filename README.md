# 🧪 SauceDemo Playwright Automation Project

This project contains end-to-end automated tests for the SauceDemo website using Playwright Test Runner.

## 🚀 Tech Stack

- Playwright
- JavaScript (ES6)
- Node.js
- Playwright Test Runner

---

## 📌 Test Scenarios Covered

### ✅ Task 1 – Positive Login Test
- Login with valid credentials
- Verify successful navigation to `/inventory.html`
- Assert products are visible

### ✅ Task 2 – Add Product to Cart
- Login
- Add first product to cart
- Verify cart badge count = 1
- Navigate to cart
- Assert product is present in cart

### ✅ Task 3 – Checkout Process
- Add product to cart
- Click Checkout
- Fill First Name, Last Name, Zip Code
- Click Continue
- Verify total price is visible
- Click Finish
- Assert success message:
  > "Thank you for your order!"

### ✅ Task 4 – Filter Test
- Login
- Select filter: **Price (Low to High)**
- Extract all product prices
- Verify prices are sorted in ascending order

### ✅ Task 5 – Parallel Test
- Login with:
  - `standard_user`
  - `problem_user`
- Tests run in parallel using Playwright workers

---

## 📂 Project Structure
tests/
│
├── login.spec.js
├── cart-checkout.spec.js
├── filter.spec.js
└── parallel-users.spec.js




---

## ⚙️ Installation

1️⃣ Clone repository:

```bash
git clone <your-repo-url>
cd <project-folder>

```



2️⃣ Install dependencies:
 
- npm install



3️⃣ Install Playwright browsers:

- npx playwright install



## Run all tests

- npx playwright test

## Run specific test file

- npx playwright test tests/filter.spec.js


## Run tests in parallel
- npx playwright test --workers=2   (config file has already changed with correct configuration to run tests in parallel)


### 📊 View HTML Report

After test execution:

- npx playwright show-report