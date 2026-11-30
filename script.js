let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents(filter = "") {
    table.innerHTML = "";

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(filter.toLowerCase()) ||
        student.usn.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(student => {
        const pending = student.fee - student.paid;

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.usn,
            student.className,
            "₹" + student.fee,
            "₹" + student.paid,
            "₹" + pending
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            students = students.filter(s => s.id !== student.id);
            saveData();
            renderStudents(search.value);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    updateDashboard();
}

function updateDashboard() {
    const totalStudents = students.length;

    const totalFees = students.reduce(
        (sum, s) => sum + s.fee, 0
    );

    const collected = students.reduce(
        (sum, s) => sum + s.paid, 0
    );

    const pending = totalFees - collected;

    document.getElementById("totalStudents").textContent =
        totalStudents;

    document.getElementById("totalFees").textContent =
        "₹" + totalFees;

    document.getElementById("collectedFees").textContent =
        "₹" + collected;

    document.getElementById("pendingFees").textContent =
        "₹" + pending;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const usn = document.getElementById("usn").value.trim();
    const className = document.getElementById("className").value.trim();
    const fee = Number(document.getElementById("fee").value);
    const paid = Number(document.getElementById("paid").value);

    if (!name || !usn || !className) {
        alert("Please fill all student details.");
        return;
    }

    if (!Number.isFinite(fee) || !Number.isFinite(paid) ||
        fee < 0 || paid < 0 || paid > fee) {
        alert("Enter valid fees. Paid amount cannot exceed total fee.");
        return;
    }

    if (students.some(s => s.usn.toLowerCase() === usn.toLowerCase())) {
        alert("This USN already exists.");
        return;
    }

    const student = {
        id: Date.now().toString(),
        name,
        usn,
        className,
        fee,
        paid
    };

    students.push(student);

    saveData();
    form.reset();
    renderStudents(search.value);
});

search.addEventListener("input", function() {
    renderStudents(search.value);
});

renderStudents();
