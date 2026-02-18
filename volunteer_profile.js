const volunteerId = localStorage.getItem("volunteerId");

if (!volunteerId) {
    window.location.href = "volunteer_login.html";
}

fetch(`/api/volunteer/${volunteerId}`)
    .then(res => res.json())
    .then(data => {
        const v = data.volunteer;

        document.getElementById("name").textContent = v.name;
        document.getElementById("phone").textContent = v.phone;
        document.getElementById("availability").textContent = v.availability;
        document.getElementById("taluk").textContent = v.taluk_id || "Not Assigned";

        const historyList = document.getElementById("dutyHistory");

        if (v.duty_history.length === 0) {
            historyList.innerHTML = "<li>No previous duties</li>";
        } else {
            v.duty_history.forEach(duty => {
                const li = document.createElement("li");
                li.textContent = `${duty.disaster_type} – ${duty.location} (${duty.date})`;
                historyList.appendChild(li);
            });
        }
    });
