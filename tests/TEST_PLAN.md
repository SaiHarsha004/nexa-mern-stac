# MERN Store — QA Test Plan

## 1. Product Scope

### Core Modules

| Module       | Endpoints/Pages                                                                                                                      | Access           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| **Auth**     | Register, Login, Refresh Token, Profile, Forgot/Reset Password                                                                       | Public + Private |
| **Products** | List (paginated/filtered/sorted), Detail, Create, Update, Delete, Image Upload, Bulk CSV                                             | Public + Admin   |
| **Orders**   | Create, My Orders, Get by ID, List All, Update Status                                                                                | Private + Admin  |
| **Payments** | Create Payment Intent (Stripe)                                                                                                       | Private          |
| **Frontend** | Home, Products, ProductDetails, Cart, Checkout, Login, Register, Profile, Search, Admin Dashboard/Products/Orders/Customers/Settings | All              |

### User Roles

- **Guest** — Browse products, view details, search
- **User** — Add to cart, checkout, view orders, manage profile
- **Admin/Manager** — All CRUD operations, order management, dashboard

### Key Workflows

1. Guest browses → registers → adds to cart → checks out → receives order
2. Admin manages products/orders/customers from dashboard
3. User resets forgotten password via email link

---

## 2. Test Case Suite

### TC-AUTH: Authentication Tests

| ID      | Description                      | Expected Result                 |
| ------- | -------------------------------- | ------------------------------- |
| AUTH-01 | Register with valid data         | 201 + tokens + user object      |
| AUTH-02 | Register with duplicate email    | 400 "User already exists"       |
| AUTH-03 | Register with missing fields     | 400 validation error            |
| AUTH-04 | Login with valid credentials     | 200 + tokens + user             |
| AUTH-05 | Login with wrong password        | 401 "Invalid email or password" |
| AUTH-06 | Login with non-existent email    | 401                             |
| AUTH-07 | Get profile with valid token     | 200 + user data                 |
| AUTH-08 | Get profile without token        | 401 "Not authorized"            |
| AUTH-09 | Refresh token with valid token   | 200 + new access token          |
| AUTH-10 | Refresh token with expired token | 401                             |

### TC-PROD: Product Tests

| ID      | Description                       | Expected Result        |
| ------- | --------------------------------- | ---------------------- |
| PROD-01 | Get all products (default)        | 200 + paginated array  |
| PROD-02 | Get products with category filter | Only matching category |
| PROD-03 | Get products with price range     | Products within range  |
| PROD-04 | Get products sorted by price_asc  | Ascending price order  |
| PROD-05 | Get single product by valid ID    | 200 + product object   |
| PROD-06 | Get product with invalid ID       | 404                    |
| PROD-07 | Create product as admin           | 201 + created product  |
| PROD-08 | Create product as user            | 403 Forbidden          |
| PROD-09 | Update product as admin           | 200 + updated fields   |
| PROD-10 | Delete product as admin           | 200 "Product removed"  |

### TC-ORDER: Order Tests

| ID     | Description                      | Expected Result           |
| ------ | -------------------------------- | ------------------------- |
| ORD-01 | Create order with valid items    | 201 + stock decremented   |
| ORD-02 | Create order with empty items    | 400 "No order items"      |
| ORD-03 | Create order exceeding stock     | 400 "Insufficient stock"  |
| ORD-04 | Get my orders                    | 200 + user's orders only  |
| ORD-05 | Admin gets all orders            | 200 + all orders          |
| ORD-06 | Update order status to Delivered | deliveredAt timestamp set |

### TC-UI: Frontend Tests

| ID    | Description                         | Expected Result                                |
| ----- | ----------------------------------- | ---------------------------------------------- |
| UI-01 | Homepage loads all sections         | Hero, Categories, Products, Newsletter visible |
| UI-02 | Product grid pagination works       | Products change on page switch                 |
| UI-03 | Product details shows discount      | Strikethrough + Save % badge                   |
| UI-04 | Add to cart updates count           | Cart badge increments                          |
| UI-05 | Cart drawer shows free shipping bar | Progress bar + threshold message               |
| UI-06 | Admin Products table loads data     | Products displayed with images                 |
| UI-07 | Admin sidebar navigation works      | All 5 pages render correctly                   |
| UI-08 | Search returns matching products    | Filtered results displayed                     |
| UI-09 | Mobile responsive layout            | No horizontal overflow on 375px                |
| UI-10 | Navbar blur on scroll               | Background blur applied after 50px scroll      |

### TC-PERF: Performance Tests

| ID      | Target                              | Threshold   |
| ------- | ----------------------------------- | ----------- |
| PERF-01 | GET /api/products response time     | < 500ms     |
| PERF-02 | GET /api/products/:id response time | < 200ms     |
| PERF-03 | Frontend initial page load          | < 3 seconds |
| PERF-04 | Frontend Lighthouse score           | > 70        |

---

## 3. Environment & Automation

### Environments

| Environment | Config                                                   |
| ----------- | -------------------------------------------------------- |
| Development | localhost:5000 (API), localhost:5173 (UI), MongoDB Atlas |
| Test Data   | 99 products seeded via `node seeder.js`                  |

### Recommended Stack

- **Unit/API**: Jest + Supertest
- **E2E**: Playwright or Cypress
- **Performance**: k6 or Lighthouse CLI
- **CI/CD**: GitHub Actions pipeline

---

## 4. Exit Criteria

- [ ] All AUTH tests pass
- [ ] All PROD tests pass
- [ ] All ORDER tests pass
- [ ] All UI tests pass in browser
- [ ] API response times < 500ms
- [ ] No critical/high severity bugs
- [ ] Admin dashboard fully functional
