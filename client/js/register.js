function register() {

    const user = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        password: document.getElementById("password").value.trim()
    };

    // Validation
    if (!user.name || !user.email || !user.phone || !user.password) {
        alert("Please fill all fields");
        return;
    }

    console.log("Sending User:", user);

    fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(async (response) => {

        const data = await response.json();

        console.log("Server Response:", data);

        alert(data.message);

        if (response.ok) {
            alert("Going to Login Page...");
            window.location.href = "./login.html";
        }

    })
    .catch((error) => {
        console.error("Error:", error);
        alert("Registration Failed!\n" + error.message);
    });

}