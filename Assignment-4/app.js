// Mini Gradebook - Lecture 08
// state -> render: the array is the truth, the page is only a picture of it

const form = document.querySelector("#form");
const list = document.querySelector("#list");
const averageText = document.querySelector("#average");
const passingText = document.querySelector("#passing");
const sortBox = document.querySelector("#sort");
const filterButtons = document.querySelectorAll(".filter");

// starting students (used only the first time, before anything is saved)
const startStudents = [
  { name: "Sara", grade: 88, subject: "Web" },
  { name: "Omar", grade: 74, subject: "Networks" },
  { name: "Mona", grade: 95, subject: "Security" },
  { name: "Youssef", grade: 52, subject: "Math" },
];

// Bonus: load from localStorage, or use the starting list
let students = JSON.parse(localStorage.getItem("students")) ?? startStudents;

let currentSubject = "All";

function save() {
  // localStorage only keeps strings -> JSON.stringify
  localStorage.setItem("students", JSON.stringify(students));
}

function render() {
  list.replaceChildren(); // clear the old list

  // Bonus: show only the chosen subject
  let shown = students.filter(
    (s) => currentSubject === "All" || s.subject === currentSubject
  );

  // Bonus: toSorted makes a copy, so the real array keeps its order
  if (sortBox.checked) {
    shown = shown.toSorted((a, b) => b.grade - a.grade);
  }

  shown.forEach((s) => {
    const li = document.createElement("li");
    if (s.grade < 60) li.classList.add("fail");

    const info = document.createElement("span");
    info.textContent = `${s.name} - ${s.subject}: ${s.grade}`; // never innerHTML

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.classList.add("delete");
    del.addEventListener("click", () => deleteStudent(s));

    li.append(info, del);
    list.append(li);
  });

  if (shown.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No students to show.";
    list.append(li);
  }

  showSummary();
}

function showSummary() {
  // average with reduce (start from 0 so an empty list does not crash)
  const total = students.reduce((sum, s) => sum + s.grade, 0);
  const average = students.length ? total / students.length : 0;
  averageText.textContent = average.toFixed(1);

  // passing count with filter
  const passing = students.filter((s) => s.grade >= 60).length;
  passingText.textContent = `${passing} of ${students.length}`;
}

function deleteStudent(student) {
  // remove this object from the array, then redraw
  students = students.filter((s) => s !== student);
  save();
  render();
}

// listen for submit on the form so the Enter key works too
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = form.elements.name.value.trim();
  const grade = Number(form.elements.grade.value);
  const subject = form.elements.subject.value;

  if (!name) return;

  students.push({ name, grade, subject });
  save();
  render();
  form.reset();
});

// Bonus: filter buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSubject = btn.dataset.subject;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

sortBox.addEventListener("change", render);

render();
