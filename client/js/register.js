function register(){

const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    password: document.getElementById("password").value
};


fetch("http://localhost:5000/api/auth/register",{

    method:"POST",

    headers:{
        "Content-Type":"application/json"
    },

    body:JSON.stringify(user)

})

.then(res=>res.json())

.then(data=>{

    alert(data.message);

    if(data.message==="User Registered Successfully"){
        window.location.href="login.html";
    }

})

.catch(error=>console.log(error));

}