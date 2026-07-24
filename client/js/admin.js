loadComplaints();

function loadComplaints() {

    fetch("http://localhost:5000/api/complaints")
    .then(res => res.json())
    .then(data => {

        const table = document.getElementById("complaintTable");

        table.innerHTML = "";

        data.forEach(complaint => {

            table.innerHTML += `
            <tr>

                <td>${complaint.title}</td>

                <td>${complaint.description}</td>

                <td>${complaint.category}</td>

                <td>${complaint.status}</td>

                <td>

                    <select onchange="updateStatus('${complaint._id}', this.value)">

                        <option value="">Select</option>

                        <option value="Pending">Pending</option>

                        <option value="In Progress">In Progress</option>

                        <option value="Resolved">Resolved</option>

                    </select>

                </td>

            </tr>
            `;

        });

    });

}


function updateStatus(id, status){

    fetch(`http://localhost:5000/api/complaints/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            status:status
        })

    })

    .then(res=>res.json())

    .then(data=>{

        alert(data.message);

        loadComplaints();

    });

}
function logout(){

    localStorage.clear();

    window.location.href="login.html";

}