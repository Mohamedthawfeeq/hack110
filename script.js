let points = {};
const PASSWORD = "snsc@123";

// Show password field only for non-student roles
document.getElementById("role").addEventListener("change", function () {
  let role = this.value;
  if (role === "student") {
    document.getElementById("passwordBox").classList.add("hidden");
  } else {
    document.getElementById("passwordBox").classList.remove("hidden");
  }
});

function login() {
  let role = document.getElementById("role").value;
  let name = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value;

  if (!name) {
    alert("Please enter your name");
    return;
  }

  // Check password for non-students
  if (role !== "student" && pass !== PASSWORD) {
    alert("Incorrect password!");
    return;
  }

  // Switch sections
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  document.getElementById("dashTitle").innerText = role.toUpperCase() + " Dashboard";

  if (role === "student") showStudent(name);
  else if (role === "mentor") showMentor();
  else if (role === "floor") showFloor();
  else if (role === "admin") showAdmin();
}

function logout() {
  // Clear input fields
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("dashContent").innerHTML = "";

  // Switch back to login
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
}

function showStudent(name) {
  let p = points[name] || 0;
  document.getElementById("dashContent").innerHTML = `
    <p>Hello <b>${name}</b>, you have <b>${p}</b> points.</p>
    <p>Milestones:</p>
    <ul>
      <li>${p >= 50 ? "✔" : "❌"} 50 Points</li>
      <li>${p >= 100 ? "✔" : "❌"} 100 Points</li>
      <li>${p >= 200 ? "✔" : "❌"} 200 Points</li>
    </ul>
  `;
}

function showMentor() {
  let content = `<p>Give points to students:</p>
    <input type="text" id="studentName" placeholder="Student Name">
    <input type="number" id="pointValue" placeholder="Points">
    <button onclick="givePoints()">Add Points</button>`;
  document.getElementById("dashContent").innerHTML = content;
}

function givePoints() {
  let name = document.getElementById("studentName").value.trim();
  let val = parseInt(document.getElementById("pointValue").value);

  if (!name || isNaN(val)) {
    alert("Enter valid details");
    return;
  }
  points[name] = (points[name] || 0) + val;
  alert("Points added to " + name);
}

function showFloor() {
  let content = "<p>Floor Standings:</p><table><tr><th>Student</th><th>Points</th></tr>";
  for (let s in points) {
    content += `<tr><td>${s}</td><td>${points[s]}</td></tr>`;
  }
  content += "</table>";
  document.getElementById("dashContent").innerHTML = content;
}

function showAdmin() {
  let content = "<p>All Users Data:</p><table><tr><th>Name</th><th>Points</th></tr>";
  for (let s in points) {
    content += `<tr><td>${s}</td><td>${points[s]}</td></tr>`;
  }
  content += "</table>";
  document.getElementById("dashContent").innerHTML = content;
}
