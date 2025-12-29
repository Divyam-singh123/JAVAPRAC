const API = "http://localhost:8081/students";

function loadStudents() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            let rows = "";
            data.forEach(s => {
                rows += `
                <tr>
                    <td>${s.id}</td>
                    <td>${s.name}</td>
                    <td>${s.course}</td>
                    <td>
                        <button onclick="deleteStudent(${s.id})">Delete</button>
                    </td>
                </tr>`;
            });
            document.getElementById("studentTable").innerHTML = rows;
        });
}

function addStudent() {
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, course})
    }).then(() => {
        loadStudents();
    });
}

function deleteStudent(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
        .then(() => loadStudents());
}

loadStudents();
