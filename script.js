let complaints = [];
let feedbacks = [];
let isLoggedIn = false;

showPage('home');

/* PAGE CONTROL */
function showPage(page) {

  if (!isLoggedIn && (page === 'submit' || page === 'history')) {
    alert("Please login first!");
    page = 'login';
  }

  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(page + 'Page').classList.remove('hidden');

  // hide header/footer on login page
  if (page === 'login') {
    document.getElementById('header').style.display = 'none';
    document.getElementById('footer').style.display = 'none';
  } else {
    document.getElementById('header').style.display = 'flex';
    document.getElementById('footer').style.display = 'block';
  }
}

/* LOGIN */
function loginUser(e) {
  e.preventDefault();

  let user = document.getElementById("loginName").value;
  let pass = document.getElementById("loginPass").value;

  if (user === "sakshi" && pass === "@999") {
    isLoggedIn = true;
    alert("Login Success");
    showPage('home');
  } else {
    alert("Wrong login");
  }
}

/* ADD COMPLAINT */
function addComplaint(e) {
  e.preventDefault();

  complaints.push({
    name: document.getElementById("name").value,
    flat: document.getElementById("flat").value,
    category: document.getElementById("category").value,
    desc: document.getElementById("desc").value
  });

  updateUI();
  showPage('home');
}

/* UPDATE UI */
function updateUI() {
  document.getElementById("pending").innerText = complaints.length;

  document.getElementById("list").innerHTML =
    complaints.slice(-5).map(c =>
      `<div class="card">${c.name} - ${c.category}</div>`
    ).join("");
}

/* FEEDBACK */
function feedback() {
  let msg = prompt("Write feedback:");
  if (msg) {
    feedbacks.push(msg);
    document.getElementById("feedbackList").innerHTML =
      feedbacks.map(f => `<div>💬 ${f}</div>`).join("");
  }
}

/* MENU */
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle('show');
}

function closeMenu() {
  document.getElementById("navMenu").classList.remove('show');
}