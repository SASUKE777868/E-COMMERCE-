async function testNewsletter() {
    console.log("Testing newsletter subscription...");
    const email = `test_${Date.now()}@example.com`;
    const res = await fetch("http://localhost:5000/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });

    console.log("Status:", res.status);
    const body = await res.json();
    console.log("Response:", JSON.stringify(body, null, 2));

    if (res.status === 201) {
        console.log("Newsletter subscription SUCCESSFUL");
    } else {
        console.log("Newsletter subscription FAILED");
    }
}

testNewsletter();
