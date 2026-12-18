// Registration form submission (local placeholder)
const regForm = document.getElementById("registrationForm");
if (regForm) {
  regForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const role = document.getElementById("role").value;
    const msg = document.getElementById("formMessage");
    msg.textContent = `Thank you, ${name}. Your registration as "${role}" has been recorded locally for this demo.`;
    msg.style.display = "block";
    regForm.reset();
  });
}

// University Books search & filter
const bookSearch = document.getElementById("bookSearch");
const categoryFilter = document.getElementById("categoryFilter");
const bookRows = document.querySelectorAll("#bookTable tbody tr");

function filterBooks() {
  if (!bookSearch || !categoryFilter) return;
  const query = bookSearch.value.toLowerCase();
  const category = categoryFilter.value;

  bookRows.forEach(function (row) {
    const text = row.textContent.toLowerCase();
    const rowCat = row.getAttribute("data-category");
    const matchesText = text.includes(query);
    const matchesCat = category === "all" || rowCat === category;
    row.style.display = matchesText && matchesCat ? "" : "none";
  });
}

if (bookSearch && categoryFilter) {
  bookSearch.addEventListener("input", filterBooks);
  categoryFilter.addEventListener("change", filterBooks);
}

// Mobile hamburger menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.innerHTML = isOpen ? "&times; Close" : "&#9776; Menu";
  });
}
