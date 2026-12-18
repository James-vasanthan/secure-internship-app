const API_URL = "http://localhost:5000/api";

const status = document.getElementById("status");
const internshipsDiv = document.getElementById("internships");
const internshipSelect = document.getElementById("internship");
const form = document.getElementById("applicationForm");
const message = document.getElementById("message");

// Load internships
async function loadInternships() {
    status.textContent = "Loading internships...";

    try {
        const response = await fetch(`${API_URL}/internships`);

        if (!response.ok) {
            throw new Error("Failed to load internships");
        }

        const internships = await response.json();

        status.textContent = "Available Internships";

        internshipsDiv.innerHTML = "";

        internships.forEach((internship) => {

            const div = document.createElement("div");

            div.className = "internship";

            div.innerHTML = `
                <strong>${internship.title}</strong>
                <br>
                Company: ${internship.company}
            `;

            internshipsDiv.appendChild(div);

            const option = document.createElement("option");

            option.value = internship.id;
            option.textContent =
                `${internship.title} - ${internship.company}`;

            internshipSelect.appendChild(option);
        });

    } catch (error) {

        status.textContent =
            "Unable to load internships. Please try again.";

        status.style.color = "red";
    }
}

// Submit application
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const internship_id = internshipSelect.value;

    // Client-side validation
    if (!name || !email || !phone || !internship_id) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        message.textContent = "Please enter a valid email.";
        message.style.color = "red";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent =
            "Phone number must contain 10 digits.";
        message.style.color = "red";
        return;
    }

    message.textContent = "Submitting...";

    try {

        const response = await fetch(`${API_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                internship_id
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Application failed");
        }

        message.textContent = data.message;
        message.style.color = "green";

        form.reset();

    } catch (error) {

        message.textContent = error.message;
        message.style.color = "red";
    }
});

loadInternships();