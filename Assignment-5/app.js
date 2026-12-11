// Gradebook Online - Lecture 09
// same idea as Lecture 08 (state -> render), but the data now comes from the server

const API = "https://jsonplaceholder.typicode.com";

const form = document.querySelector("#form");
const addBtn = document.querySelector("#add");
const list = document.querySelector("#list");
const statusMsg = document.querySelector("#status");
const postMsg = document.querySelector("#post-msg");
const subjectSelect = document.querySelector("#subject");
const filtersBox = document.querySelector("#filters");
const averageText = document.querySelector("#average");
const passingText = document.querySelector("#passing");
const sortBox = document.querySelector("#sort");
const reloadBtn = document.querySelector("#reload");

let students = []; // state: empty at first
let subjects = [];
let currentSubject = "All";

// ---------- loading ----------

// one helper for every GET: timeout + res.ok check
async function getJSON(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) }); // give up after 5 s
  if (!res.ok) throw new Error(`HTTP ${res.status}`); // 404 is NOT a rejection
  return res.json(); // second wait: the body
}

// students.json and subjects.json do not depend on each other -> load in parallel
async function loadData() {
  statusMsg.textContent = "Loading..."; // ⏳
  statusMsg.className = "";
  try {
    [students, subjects] = await Promise.all([
      getJSON("students.json"),
      getJSON("subjects.json"),
    ]);
    statusMsg.textContent = ""; // ✅
    buildSubjects();
    render();
  } catch (err) {
    // ❌ friendly message (rename students.json to test it)
    statusMsg.textContent = `Could not load students (${err.message}). Try again later.`;
    statusMsg.className = "error";
  }
}

// Bonus: loadStudents twice
// 1) async / await
async function loadStudents() {
  statusMsg.textContent = "Loading...";
  try {
    students = await getJSON("students.json");
    statusMsg.textContent = "";
    render();
  } catch (err) {
    statusMsg.textContent = "Could not load students.";
  }
}

// 2) the same thing with .then()
function loadStudentsThen() {
  statusMsg.textContent = "Loading...";
  fetch("students.json", { signal: AbortSignal.timeout(5000) })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json(); // return the next promise so the chain waits
    })
    .then((data) => {
      students = data;
      statusMsg.textContent = "";
      render();
    })
    .catch((err) => {
      statusMsg.textContent = "Could not load students.";
      console.log("Failed:", err.message);
    });
}

// ---------- drawing ----------

function buildSubjects() {
  subjectSelect.replaceChildren();
  filtersBox.replaceChildren();

  ["All", ...subjects].forEach((subject) => {
    if (subject !== "All") {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      subjectSelect.append(option);
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = subject;
    btn.classList.add("filter");
    if (subject === currentSubject) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentSubject = subject;
      filtersBox.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    });
    filtersBox.append(btn);
  });
}

function render() {
  list.replaceChildren();

  let shown = students.filter(
    (s) => currentSubject === "All" || s.subject === currentSubject
  );
  if (sortBox.checked) {
    shown = shown.toSorted((a, b) => b.grade - a.grade);
  }

  shown.forEach((s) => {
    const li = document.createElement("li");
    if (s.grade < 60) li.classList.add("fail");

    const info = document.createElement("span");
    // server data goes in with textContent, never innerHTML
    info.textContent = `${s.name} - ${s.subject}: ${s.grade}`;
    if (s.id) info.textContent += ` (id ${s.id})`;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.classList.add("delete");
    del.addEventListener("click", () => {
      students = students.filter((x) => x !== s);
      render();
    });

    li.append(info, del);
    list.append(li);
  });

  if (shown.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No students to show.";
    list.append(li);
  }

  const total = students.reduce((sum, s) => sum + s.grade, 0);
  averageText.textContent = (students.length ? total / students.length : 0).toFixed(1);
  const passing = students.filter((s) => s.grade >= 60).length;
  passingText.textContent = `${passing} of ${students.length}`;
}

// ---------- sending (POST) ----------

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const student = {
    name: form.elements.name.value.trim(),
    grade: Number(form.elements.grade.value),
    subject: form.elements.subject.value,
  };
  if (!student.name) return;

  addBtn.disabled = true; // ⏳ stop double clicks
  postMsg.textContent = "Sending...";
  postMsg.className = "";

  try {
    const res = await fetch(`${API}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student), // body must be a string
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const saved = await res.json(); // 201 Created + the object with an id

    students.push({ ...student, id: saved.id });
    render();
    form.reset();
    postMsg.textContent = `Saved! The server returned id ${saved.id}.`; // ✅
  } catch (err) {
    postMsg.textContent = "Could not save the student. Try again."; // ❌
    postMsg.className = "error";
  } finally {
    addBtn.disabled = false; // always
  }
});

sortBox.addEventListener("change", render);
reloadBtn.addEventListener("click", loadStudentsThen);

// ---------- Bonus: weather card ----------
// two dependent requests: city -> coordinates -> forecast

const weatherForm = document.querySelector("#weather-form");
const weatherBtn = document.querySelector("#weather-btn");
const weatherText = document.querySelector("#weather");

async function getWeather(city) {
  // 1) geocoding: city name -> latitude / longitude
  const geo = await getJSON(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  if (!geo.results || geo.results.length === 0) throw new Error("City not found");
  const { name, country, latitude, longitude } = geo.results[0];

  // 2) forecast: needs the result of step 1, so it waits for it
  const data = await getJSON(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
  );
  return { name, country, temp: data.current.temperature_2m, wind: data.current.wind_speed_10m };
}

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  weatherBtn.disabled = true;
  weatherText.textContent = "Loading...";
  try {
    const w = await getWeather(weatherForm.elements.city.value.trim());
    weatherText.textContent = `${w.name}, ${w.country}: ${w.temp}°C, wind ${w.wind} km/h`;
  } catch (err) {
    weatherText.textContent = `Could not get the weather (${err.message}).`;
  } finally {
    weatherBtn.disabled = false;
  }
});

loadData();
