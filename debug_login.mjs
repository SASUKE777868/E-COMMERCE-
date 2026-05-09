async function testLogin() {
  const username = "aura"; // One of the users I saw in the DB
  const password = "password123"; // Assuming this was the password or I should use the one I just created
  
  // Actually, let's use the one I just created to be sure of the password
  // (Wait, I don't have the exact username here without looking at the output again)
  // Let's create a new one and then login
  
  const newUsername = "login_test_" + Date.now();
  const newPassword = "test_password";
  
  console.log(`Step 1: Registering ${newUsername}`);
  const regRes = await fetch("http://localhost:5000/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: newUsername, password: newPassword }),
  });
  
  if (regRes.status !== 201) {
    console.error("Registration failed in login test");
    return;
  }
  console.log("Registration successful");

  console.log(`Step 2: Logging in as ${newUsername}`);
  const loginRes = await fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: newUsername, password: newPassword }),
  });

  const loginStatus = loginRes.status;
  const loginBody = await loginRes.json();
  const cookies = loginRes.headers.get("set-cookie");

  console.log(`Login Status: ${loginStatus}`);
  console.log("Login Body:", JSON.stringify(loginBody, null, 2));
  console.log("Cookies received:", cookies);

  if (loginStatus === 200) {
    console.log("Login SUCCESSFUL");
    
    console.log("Step 3: Checking current user session");
    const userRes = await fetch("http://localhost:5000/api/user", {
      headers: {
        "Cookie": cookies || ""
      }
    });
    
    console.log(`Get User Status: ${userRes.status}`);
    const userBody = await userRes.json();
    console.log("User Body:", JSON.stringify(userBody, null, 2));
    
    if (userRes.status === 200 && userBody.username === newUsername) {
      console.log("Session verification SUCCESSFUL");
    } else {
      console.log("Session verification FAILED");
    }
  } else {
    console.log("Login FAILED");
  }
}

testLogin();
