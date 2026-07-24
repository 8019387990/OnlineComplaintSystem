async function login(){

    const user = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    console.log("Login User:", user);

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(user)
            }
        );

        const data = await response.json();

        console.log(data);

        if(response.ok){

            alert("Login Successful");

            localStorage.setItem("token", data.token);

            window.location.href = "dashboard.html";

        }
        else{

            alert(data.message);

        }

    }
    catch(error){

        console.log(error);
        alert("Server Error");

    }
}