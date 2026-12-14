document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent refresh

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const year = document.getElementById("year").value.trim();
    const section = document.getElementById("section").value.trim();
    const email = document.getElementById("email").value.trim();

    // Validation
    if (!name || !course || !year || !section || !email) {
        alert("Please fill out all fields!");
        return;
    }

    // Display output
    const output = `
        <strong>Name:</strong> ${name} <br>
        <strong>Course:</strong> ${course} <br>
        <strong>Year Level:</strong> ${year} <br>
        <strong>Section:</strong> ${section} <br>
        <strong>Email:</strong> ${email}
    `;

    document.getElementById("output").innerHTML = output;
});

// Clear button
document.getElementById("clearBtn").addEventListener("click", () => {
    document.getElementById("studentForm").reset();
    document.getElementById("output").innerHTML = "";
});