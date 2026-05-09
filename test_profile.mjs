import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000';

async function testProfileFlow() {
  console.log('1. Registering test account...');
  const regRes = await fetch(`${BASE_URL}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: `test${Date.now()}`, password: 'password123' }),
  });
  const cookie = regRes.headers.get('set-cookie');
  console.log('Registration status:', regRes.status);
  
  if (!cookie) {
      console.log('No cookie received. Exiting.');
      return;
  }

  console.log('2. Simulating Checkout (creating an order)...');
  const orderRes = await fetch(`${BASE_URL}/api/user/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookie },
    body: JSON.stringify({ 
        totalAmount: "120.00", 
        items: JSON.stringify([{ id: 1, name: "Test Item1", price: "$120.00", quantity: 1 }]) 
    }),
  });
  console.log('Order creation status:', orderRes.status);

  console.log('3. Fetching User Orders...');
  const fetchOrdersRes = await fetch(`${BASE_URL}/api/user/orders`, {
    headers: { 'Cookie': cookie },
  });
  console.log('Fetch orders status:', fetchOrdersRes.status);
  console.log('Orders data:', await fetchOrdersRes.json());
  
  console.log('4. Adding an Address...');
  const addAddrRes = await fetch(`${BASE_URL}/api/user/addresses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookie },
    body: JSON.stringify({ 
        street: "123 Main St", 
        city: "San Francisco",
        state: "CA",
        zipCode: "94105",
        country: "USA"
    }),
  });
  console.log('Add address status:', addAddrRes.status);

  console.log('5. Fetching User Addresses...');
  const fetchAddrRes = await fetch(`${BASE_URL}/api/user/addresses`, {
    headers: { 'Cookie': cookie },
  });
  console.log('Fetch addresses status:', fetchAddrRes.status);
  console.log('Addresses data:', await fetchAddrRes.json());
}

testProfileFlow().catch(console.error);
