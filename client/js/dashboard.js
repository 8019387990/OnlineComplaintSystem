const userName = localStorage.getItem("userName");
document.getElementById("welcome").innerHTML =
    "Welcome, <b>" + userName + "</b>";

const userId = localStorage.getItem("userId");

fetch(`http://localhost:5000/api/complaints/user/${userId}`)
    .then(response => response.json())
    .then(data => {

        // Dashboard Cards
        document.getElementById("totalCount").innerText = data.length;

        let pending = data.filter(c => c.status === "Pending").length;
        let resolved = data.filter(c => c.status === "Resolved").length;

        document.getElementById("pendingCount").innerText = pending;
        document.getElementById("resolvedCount").innerText = resolved;

        // Complaint Table
        let table = document.getElementById("complaintTable");

        table.innerHTML = "";

        data.forEach(complaint => {

            table.innerHTML += `
            <tr>
                <td>${complaint.title}</td>
                <td>${complaint.category}</td>
                <td>${complaint.description}</td>
                <td>
${
    complaint.status === "Pending"
        ? '<span class="status-pending">Pending</span>'
        : complaint.status === "In Progress"
        ? '<span class="status-progress">In Progress</span>'
        : '<span class="status-resolved">Resolved</span>'
}
</td>
            </tr>
            `;

        });

    })
    .catch(error => {
        console.log(error);
    });

function logout() {

    localStorage.clear();

    window.location.href = "login.html";

}