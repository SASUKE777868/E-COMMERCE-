async function testSupport() {
    console.log("Testing support ticket creation...");
    const res = await fetch("http://localhost:5000/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: "Test User",
            email: "test@example.com",
            topic: "Shipping",
            message: "This is a test support message."
        }),
    });

    console.log("Status:", res.status);
    const body = await res.json();
    console.log("Response:", JSON.stringify(body, null, 2));

    if (res.status === 201) {
        console.log("Support ticket creation SUCCESSFUL");
    } else {
        console.log("Support ticket creation FAILED");
    }
}

testSupport();
