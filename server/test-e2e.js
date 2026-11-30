const http = require('http');

async function testEndpoint(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data), headers: res.headers });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data, headers: res.headers });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- Starting KINETIX Systems End-to-End Tests ---');

  // 1. Health check
  console.log('\n[Test 1] Testing /api/health...');
  const healthRes = await testEndpoint({
    hostname: 'localhost',
    port: 5000,
    path: '/api/health',
    method: 'GET',
  });
  console.log(`Status: ${healthRes.status}, Response:`, healthRes.data);
  if (healthRes.status !== 200 || healthRes.data.status !== 'healthy') {
    throw new Error('Health check failed!');
  }

  // 2. Submit valid inquiry
  console.log('\n[Test 2] Submitting valid project inquiry...');
  const validInquiry = {
    fullName: 'Jane Doe',
    businessName: 'Apex Retailers',
    email: 'jane@apexretail.com',
    phone: '+1 555-019-9876',
    service: 'E-Commerce Development',
    budget: '$5,000 - $10,000',
    description: 'We need a scalable modern e-commerce storefront with Stripe integration.',
  };
  const submitRes = await testEndpoint(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/inquiries',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    validInquiry
  );
  console.log(`Status: ${submitRes.status}, Response:`, submitRes.data);
  if (submitRes.status !== 201 || !submitRes.data.referenceCode) {
    throw new Error('Inquiry creation failed!');
  }

  // 3. Validation rejection for missing description
  console.log('\n[Test 3] Testing validation rejection for empty fields...');
  const invalidInquiry = {
    fullName: '',
    email: 'invalid-email',
    service: '',
    description: 'short',
  };
  const invalidRes = await testEndpoint(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/inquiries',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    invalidInquiry
  );
  console.log(`Status: ${invalidRes.status}, Response:`, invalidRes.data);
  if (invalidRes.status !== 400 || !invalidRes.data.validationErrors) {
    throw new Error('Validation failure test did not return 400!');
  }

  // 4. Retrieve leads via Admin API
  console.log('\n[Test 4] Querying leads with admin authentication...');
  const leadsRes = await testEndpoint({
    hostname: 'localhost',
    port: 5000,
    path: '/api/inquiries?adminKey=kinetix2026',
    method: 'GET',
  });
  console.log(`Status: ${leadsRes.status}, Leads count:`, leadsRes.data.count);
  const found = leadsRes.data.inquiries.find((i) => i.referenceCode === submitRes.data.referenceCode);
  if (!found) {
    throw new Error('Submitted inquiry not found in database records!');
  }
  console.log(`Verified inquiry stored in SQLite: Ref ${found.referenceCode}, Client: ${found.fullName}`);

  // 5. Test Frontend Static serving
  console.log('\n[Test 5] Checking static frontend serving...');
  const staticRes = await testEndpoint({
    hostname: 'localhost',
    port: 5000,
    path: '/',
    method: 'GET',
  });
  console.log(`Status: ${staticRes.status}, Content Length: ${staticRes.raw?.length || 0} bytes`);
  if (!staticRes.raw.includes('KINETIX Systems')) {
    throw new Error('Frontend index.html did not contain KINETIX Systems!');
  }

  console.log('\n✅ ALL END-TO-END TESTS PASSED SUCCESSFULLY!\n');
}

// Start server, run tests, and exit
const { server } = require('./src/server.js');
setTimeout(async () => {
  try {
    await runTests();
    server.close();
    process.exit(0);
  } catch (err) {
    console.error('Test Suite Failed:', err);
    server.close();
    process.exit(1);
  }
}, 500);
