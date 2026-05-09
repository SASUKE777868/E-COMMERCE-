async function testRegister() {
  const username = "tester" + Date.now();
  const password = "password123";
  console.log(`Attempting to register user: ${username}`);
  
  try {
    const response = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    
    const status = response.status;
    const body = await response.json();
    
    console.log(`Status: ${status}`);
    console.log("Response Body:", JSON.stringify(body, null, 2));
    
    if (status === 201) {
      console.log("Registration SUCCESSFUL");
    } else {
      console.log("Registration FAILED");
    }
  } catch (error) {
    console.error("Error during registration test:", error);
  }
}

testRegister();
