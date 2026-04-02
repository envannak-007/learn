/* ================= MENU (Mobile) ================= */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const menuOpenBtn = document.getElementById("openBtn");
const menuCloseBtn = document.getElementById("closeBtn");

if (menuOpenBtn) {
  menuOpenBtn.onclick = () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  };
}

if (menuCloseBtn) {
  menuCloseBtn.onclick = closeMenu;
}

if (overlay) {
  overlay.onclick = closeMenu;
}

function closeMenu() {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
}


/* ================= SEARCH MODAL ================= */
const modal = document.getElementById("searchModal");
const searchOpenBtn = document.getElementById("openSearch");
const searchCloseBtn = document.getElementById("closeSearch");

if (searchOpenBtn) {
  searchOpenBtn.onclick = () => {
    modal.style.display = "block";
  };
}

if (searchCloseBtn) {
  searchCloseBtn.onclick = () => {
    modal.style.display = "none";
  };
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


/* ================= DARK MODE ================= */
const toggle = document.getElementById("darkToggle");

// Load saved mode
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
}

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("mode", "dark");
    } else {
      localStorage.setItem("mode", "light");
    }
  });
}


/* ================= NAVBAR SCROLL ================= */
let lastScroll = 0;
const navbar = document.querySelector(".navmenu");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    navbar.classList.add("hide"); // scroll down
  } else {
    navbar.classList.remove("hide"); // scroll up
  }

  lastScroll = currentScroll;
});


/* ================= SPA PAGE LOAD ================= */
const content = document.getElementById("content");

function loadPage() {
  let page = location.hash.replace("#", "") || "home";

  content.innerHTML = "<p>Loading...</p>";
  content.classList.remove("show");

  setTimeout(() => {
    fetch(page + ".html")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.text();
      })
      .then((data) => {
        content.innerHTML = data;
        content.classList.add("show");
        setActive(page);
      })
      .catch(() => {
        content.innerHTML = "<h1>404 Not Found</h1>";
        content.classList.add("show");
      });
  }, 200);
}


/* ================= ACTIVE MENU ================= */
function setActive(page) {
  document.querySelectorAll(".page-link").forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + page) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("hashchange", loadPage);
window.addEventListener("load", loadPage);