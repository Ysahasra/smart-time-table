const facultyForm = document.getElementById("facultyForm");
const timetableDiv = document.getElementById("timetable");
let facultyList = [];

// When form is submitted
facultyForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("facultyName").value;
  const checkboxes = document.querySelectorAll("input[type=checkbox]:checked");

  let days = [];
  checkboxes.forEach(cb => days.push(cb.value));

  facultyList.push({ name, days });

  document.getElementById("facultyName").value = "";
  checkboxes.forEach(cb => cb.checked = false);

  generateTimetable();
});

// Function to generate timetable
function generateTimetable() {
  timetableDiv.innerHTML = "";
  let html = "<table border='1' cellpadding='10'><tr><th>Faculty</th><th>Available Days</th></tr>";

  facultyList.forEach(faculty => {
    html += `<tr><td>${faculty.name}</td><td>${faculty.days.join(", ")}</td></tr>`;
  });

  html += "</table>";
  timetableDiv.innerHTML = html;
}
