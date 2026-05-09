// fetch is global in Node 18+

const VERCEL_URL = "https://luxury-style-hub.vercel.app";

async function testVercel() {
    console.log(`Starting tests on ${VERCEL_URL}...`);

    const username = `admin_test_${Date.now()}`;
    const password = "password123";
    const securityKey = "AURA-ADMIN-2024";

    // 1. Register Admin
    console.log("\nStep 1: Registering Admin User...");
    const regRes = await fetch(`${VERCEL_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, securityKey })
    });

    console.log(`Registration Status: ${regRes.status}`);
    const regBody = await regRes.json();
    console.log("Registration Response:", JSON.stringify(regBody, null, 2));

    if (regRes.status !== 201) {
        console.error("Registration failed. Stopping tests.");
        return;
    }

    const cookie = regRes.headers.get('set-cookie');
    console.log("Session Cookie received:", cookie ? "Yes" : "No");

    // 2. Update Site Config
    console.log("\nStep 2: Updating Swimwear Access Code (Admin Only)...");
    const configRes = await fetch(`${VERCEL_URL}/api/site-config`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Cookie": cookie || ""
        },
        body: JSON.stringify({ key: "swimwear_access_code", value: "889900" })
    });

    console.log(`Update Config Status: ${configRes.status}`);
    const configBody = await configRes.json();
    console.log("Update Config Response:", JSON.stringify(configBody, null, 2));

    // 3. Verify Config (Public Endpoint)
    console.log("\nStep 3: Verifying Config via public endpoint...");
    const verifyRes = await fetch(`${VERCEL_URL}/api/site-config/swimwear_access_code`);
    console.log(`Verify Config Status: ${verifyRes.status}`);
    const verifyBody = await verifyRes.json();
    console.log("Verify Config Response:", JSON.stringify(verifyBody, null, 2));

    if (verifyBody.value === "889900") {
        console.log("SUCCESS: Access code was updated and is retrievable.");
    } else {
        console.warn("WARNING: Access code mismatch or not updated (Note: Vercel in-memory DB may not persist).");
    }

    // 4. Check Products
    console.log("\nStep 4: Fetching Products...");
    const prodRes = await fetch(`${VERCEL_URL}/api/products`);
    console.log(`Products Status: ${prodRes.status}`);
    const products = await prodRes.json();
    console.log(`Total Products found: ${Array.isArray(products) ? products.length : 'Error'}`);
}

testVercel().catch(console.error);
