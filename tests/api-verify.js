/**
 * MERN Store — API Verification Script
 * Runs automated tests against the live backend API
 * Usage: node tests/api-verify.js
 */

const BASE = 'http://localhost:5000/api';

const results = { pass: 0, fail: 0, tests: [] };

async function test(id, desc, fn) {
  try {
    await fn();
    results.pass++;
    results.tests.push({ id, desc, status: 'PASS' });
    console.log(`  ✅ ${id}: ${desc}`);
  } catch (err) {
    results.fail++;
    results.tests.push({ id, desc, status: 'FAIL', error: err.message });
    console.log(`  ❌ ${id}: ${desc} — ${err.message}`);
  }
}

function assert(cond, msg) { if (!cond) throw new Error(msg); }

async function fetchJSON(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...opts.headers },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function run() {
  console.log('\n🧪 MERN Store API Verification\n');
  console.log('═══════════════════════════════════════════');

  // ═══ PRODUCT TESTS ═══
  console.log('\n📦 Product API Tests');
  console.log('───────────────────────');

  let firstProductId;

  await test('PROD-01', 'GET /products returns paginated list', async () => {
    const { status, data } = await fetchJSON(`${BASE}/products`);
    assert(status === 200, `Status ${status}`);
    assert(data.success === true, 'success should be true');
    assert(Array.isArray(data.products), 'products should be array');
    assert(data.products.length > 0, 'should have products');
    assert(data.total > 0, 'total should be > 0');
    firstProductId = data.products[0]._id;
  });

  await test('PROD-02', 'GET /products?category=Fashion filters correctly', async () => {
    const { status, data } = await fetchJSON(`${BASE}/products?category=Fashion`);
    assert(status === 200, `Status ${status}`);
    assert(data.products.every(p => p.category === 'Fashion'), 'All should be Fashion');
  });

  await test('PROD-03', 'GET /products?minPrice=100&maxPrice=200 filters price range', async () => {
    const { status, data } = await fetchJSON(`${BASE}/products?minPrice=100&maxPrice=200`);
    assert(status === 200, `Status ${status}`);
    assert(data.products.every(p => p.price >= 100 && p.price <= 200), 'Prices in range');
  });

  await test('PROD-04', 'GET /products?sort=price_asc returns ascending order', async () => {
    const { status, data } = await fetchJSON(`${BASE}/products?sort=price_asc`);
    assert(status === 200, `Status ${status}`);
    for (let i = 1; i < data.products.length; i++) {
      assert(data.products[i].price >= data.products[i-1].price, 'Should be ascending');
    }
  });

  await test('PROD-05', 'GET /products/:id returns single product', async () => {
    const { status, data } = await fetchJSON(`${BASE}/products/${firstProductId}`);
    assert(status === 200, `Status ${status}`);
    assert(data.product._id === firstProductId, 'ID should match');
    assert(data.product.name, 'Should have name');
    assert(data.product.price > 0, 'Price > 0');
  });

  await test('PROD-06', 'GET /products/invalidid returns error', async () => {
    const { status } = await fetchJSON(`${BASE}/products/000000000000000000000000`);
    assert(status === 404 || status === 500, `Should be 404/500, got ${status}`);
  });

  await test('PROD-07', 'Products have discountPrice field', async () => {
    const { data } = await fetchJSON(`${BASE}/products`);
    const withDiscount = data.products.filter(p => p.discountPrice > 0);
    assert(withDiscount.length > 0, 'Some products should have discountPrice');
  });

  await test('PROD-08', 'Products have tags field', async () => {
    const { data } = await fetchJSON(`${BASE}/products`);
    const withTags = data.products.filter(p => p.tags && p.tags.length > 0);
    assert(withTags.length > 0, 'Some products should have tags');
  });

  await test('PROD-09', 'Products have images with URLs', async () => {
    const { data } = await fetchJSON(`${BASE}/products`);
    assert(data.products.every(p => p.images && p.images.length > 0 && p.images[0].url), 'All should have images');
  });

  await test('PROD-10', 'GET /products?pageSize=5 limits results', async () => {
    const { data } = await fetchJSON(`${BASE}/products?pageSize=5`);
    assert(data.products.length <= 5, `Should have ≤ 5 products, got ${data.products.length}`);
  });

  // ═══ AUTH TESTS ═══
  console.log('\n🔐 Auth API Tests');
  console.log('───────────────────────');

  const testEmail = `test_${Date.now()}@example.com`;
  let accessToken;

  await test('AUTH-01', 'POST /auth/register creates new user', async () => {
    const { status, data } = await fetchJSON(`${BASE}/auth/register`, {
      method: 'POST',
      body: JSON.stringify({ name: 'Test User', email: testEmail, password: 'Test123!' }),
    });
    assert(status === 201, `Status ${status}: ${JSON.stringify(data)}`);
    assert(data.accessToken, 'Should return accessToken');
    assert(data.user.email === testEmail, 'Email should match');
    accessToken = data.accessToken;
  });

  await test('AUTH-02', 'POST /auth/register duplicate fails', async () => {
    const { status } = await fetchJSON(`${BASE}/auth/register`, {
      method: 'POST',
      body: JSON.stringify({ name: 'Test', email: testEmail, password: 'Test123!' }),
    });
    assert(status === 400, `Should be 400, got ${status}`);
  });

  await test('AUTH-03', 'POST /auth/login with valid creds', async () => {
    const { status, data } = await fetchJSON(`${BASE}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email: testEmail, password: 'Test123!' }),
    });
    assert(status === 200, `Status ${status}`);
    assert(data.accessToken, 'Should return accessToken');
    accessToken = data.accessToken;
  });

  await test('AUTH-04', 'POST /auth/login wrong password', async () => {
    const { status } = await fetchJSON(`${BASE}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email: testEmail, password: 'wrong' }),
    });
    assert(status === 401, `Should be 401, got ${status}`);
  });

  await test('AUTH-05', 'GET /auth/me with valid token', async () => {
    const { status, data } = await fetchJSON(`${BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    assert(status === 200, `Status ${status}`);
    assert(data.user.email === testEmail, 'Email should match');
  });

  await test('AUTH-06', 'GET /auth/me without token fails', async () => {
    const { status } = await fetchJSON(`${BASE}/auth/me`);
    assert(status === 401, `Should be 401, got ${status}`);
  });

  await test('AUTH-07', 'POST /products without admin role fails', async () => {
    const { status } = await fetchJSON(`${BASE}/products`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ name: 'Test', price: 10, description: 'test', brand: 'test', category: 'test' }),
    });
    assert(status === 403, `Should be 403, got ${status}`);
  });

  // ═══ PERFORMANCE TESTS ═══
  console.log('\n⚡ Performance Tests');
  console.log('───────────────────────');

  await test('PERF-01', 'GET /products responds < 500ms', async () => {
    const start = Date.now();
    await fetchJSON(`${BASE}/products`);
    const elapsed = Date.now() - start;
    assert(elapsed < 500, `Took ${elapsed}ms (threshold: 500ms)`);
  });

  await test('PERF-02', 'GET /products/:id responds < 200ms', async () => {
    const start = Date.now();
    await fetchJSON(`${BASE}/products/${firstProductId}`);
    const elapsed = Date.now() - start;
    assert(elapsed < 200, `Took ${elapsed}ms (threshold: 200ms)`);
  });

  // ═══ SUMMARY ═══
  console.log('\n═══════════════════════════════════════════');
  console.log(`\n📊 Results: ${results.pass} passed, ${results.fail} failed out of ${results.pass + results.fail} tests`);
  console.log(`   Pass Rate: ${((results.pass / (results.pass + results.fail)) * 100).toFixed(1)}%`);

  if (results.fail > 0) {
    console.log('\n❌ Failed Tests:');
    results.tests.filter(t => t.status === 'FAIL').forEach(t => {
      console.log(`   ${t.id}: ${t.error}`);
    });
  }

  console.log('');
  process.exit(results.fail > 0 ? 1 : 0);
}

run().catch(err => { console.error('Fatal:', err); process.exit(1); });
