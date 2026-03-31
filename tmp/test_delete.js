const http = require('http');

const id = 16;
const token = 'ccdv-admin-token-secure-2026';

const options = {
  hostname: 'localhost',
  port: 3000,
  path: `/api/admin/products/${id}`,
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Body:', data);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();
