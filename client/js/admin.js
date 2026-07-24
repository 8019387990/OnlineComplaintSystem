async function loadComplaints() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/complaints"
        );

        const data = await response.json();

        const table = document.getElementById("complaintTable");

        table.innerHTML = "";


        data.forEach(complaint => {

            table.innerHTML += `

            <tr>

                <td>${complaint.title}</td>

                <td>${complaint.description}</td>

                <td>${complaint.category}</td>

                <td>
                    <span>
                    ${complaint.status}
                    </span>
                </td>


                <td>

                    <select 
                    onchange="updateStatus('${complaint._id}', this.value)">

                        <option value="">
                        Change Status
                        </option>

                        <option value="Pending">
                        Pending
                        </option>

                        <option value="In Progress">
                        In Progress
                        </option>

                        <option value="Resolved">
                        Resolved
                        </option>

                    </select>

                </td>


            </tr>

            `;

        });


    }
    catch(error){

        console.log(error);

        alert("Failed to load complaints");

    }

}



async function updateStatus(id, status){


    if(status === ""){
        return;
    }


    try{


        const response = await fetch(

            `http://localhost:5000/api/complaints/${id}`,

            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    status:status

                })

            }

        );


        const data = await response.json();


        alert(data.message);


        loadComplaints();


    }
    catch(error){

        console.log(error);

        alert("Status update failed");

    }


}



function logout(){

    localStorage.clear();

    window.location.href="login.html";

}



loadComplaints();