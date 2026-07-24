console.log("Login JS loaded");
function login() {

    const user = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(data => {

        if (data.token) {

            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.user._id);
            localStorage.setItem("userName", data.user.name);

            alert("Login Successful");

            window.location.href = "dashboard.html";

        } else {
            alert(data.message);
        }

    })
    .catch(error => console.log(error));
}