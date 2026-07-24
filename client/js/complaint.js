function submitComplaint() {

    const complaint = {
        user: localStorage.getItem("userId"),
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        category: document.getElementById("category").value
    };

    fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(complaint)
    })
    .then(res => res.json())
    .then(data => {
        alert("Complaint Submitted Successfully");
        window.location.href = "dashboard.html";
    })
    .catch(err => console.log(err));
}