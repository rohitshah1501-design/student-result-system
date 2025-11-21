let results = JSON.parse(localStorage.getItem("results")) || [];

document.getElementById("resultForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let m1 = parseInt(document.getElementById("m1").value);
    let m2 = parseInt(document.getElementById("m2").value);
    let m3 = parseInt(document.getElementById("m3").value);

    let total = m1 + m2 + m3;
    let percentage = (total / 300) * 100;
    let status = (m1 >= 35 && m2 >= 35 && m3 >= 35) ? "PASS" : "FAIL";

    let student = { name, total, percentage, status };

    results.push(student);
    localStorage.setItem("results", JSON.stringify(results));
    
    renderTable();
    e.target.reset();
});

function renderTable() {
    let table = document.getElementById("resultTable");
    table.innerHTML = "";

    results.forEach((r) => {
        table.innerHTML += `
            <tr>
                <td>${r.name}</td>
                <td>${r.total}</td>
                <td>${r.percentage.toFixed(2)}%</td>
                <td class="${r.status === 'PASS' ? 'pass' : 'fail'}">${r.status}</td>
            </tr>
        `;
    });
}

renderTable();
