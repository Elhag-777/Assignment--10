// ^ Write your JavaScript code here

// dark mode

var themeBtn = document.getElementById("theme-toggle-button");
var html = document.documentElement;
// console.log(document.documentElement);

if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

themeBtn.addEventListener("click", function () {
  toggleTheme();
});

function toggleTheme() {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark"); // light mode
    localStorage.setItem("theme", "light");
  } else {
    html.classList.add("dark"); // dark mode
    localStorage.setItem("theme", "dark");
  }
}

//////////////////////////////////////////

//scrollspy

var navAnchors = document.querySelectorAll(".nav-links a");
// console.log(navAnchors);

var sections = document.querySelectorAll("section");
// console.log(sections);

window.addEventListener("scroll", function () {
  scrollspy();
});

function scrollspy() {
  var currentId = "";
  //  console.log(scrollY);
  for (var i = 0; i < sections.length; i++) {
    // console.log(sections[i]);
    var currentSection = sections[i];
    if (scrollY >= currentSection.offsetTop - 100) {
      currentId = currentSection.getAttribute("id");
      //   console.log(currentId);
    }

    // console.log(`${currentSection.id  }     `+currentSection.offsetTop)
  }
  //   for (var j = 0; j < navAnchors.length; j++) {

  //     if (navAnchors[j].getAttribute("href") === `#${currentId}`) {
  //       navAnchors[j].classList.add("active");
  //     //   console.log(navAnchors[j]);

  //     } else {
  //       navAnchors[j].classList.remove("active");
  //     }
  //   }

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle(
      "active",
      anchor.getAttribute("href") === `#${currentId}`,
    );
  });
}
// //////////////////////////////////

var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var cardContainer = document.getElementById("testimonials-carousel");
var card = document.querySelector(".testimonial-card").offsetWidth;
// console.log(card);
var indicators = document.querySelectorAll(".carousel-indicator");
var totalCards = cardContainer.children.length;
console.log(totalCards);

var currentPosition = 0;
nextBtn.addEventListener("click", function () {
  currentPosition++;
  // console.log(currentPosition *card);
  if (currentPosition === totalCards - 2) {
    currentPosition = 0;
  }
  //   cardContainer.style.transform = `translateX(${card * currentPosition}px)`;
  //   updateIndicators();
  autoSlide();
});

prevBtn.addEventListener("click", function () {
  currentPosition--;
  // console.log(currentPosition *card);
  if (currentPosition < 0) {
    currentPosition = totalCards - 3;
  }
  //   cardContainer.style.transform = `translateX(${card * currentPosition}px)`;
  //   updateIndicators();
  autoSlide();
});

function updateIndicators() {
  for (var i = 0; i < indicators.length; i++) {
    if (i === currentPosition) {
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].classList.add("active", "scale-125", "bg-accent");
      //   indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("active", "scale-125", "bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      //   indicators[i].setAttribute("aria-selected", "false");
    }
  }

  for (var index = 0; index < indicators.length; index++) {
    indicators[index].addEventListener("click", function (e) {
      console.log(e.currentTarget);
      currentPosition = parseInt(
        e.currentTarget.getAttribute("data-index"),
        10,
      );
      console.log(currentPosition);
      autoSlide();
      //   console.log(e.target);
    });
  }
}
//  0100 <= 4
autoSlide();
// bg-slate-400 dark:bg-slate-600
// active bg-accent scale-125

function autoSlide() {
  cardContainer.style.transform = `translateX(${card * currentPosition}px)`;
  updateIndicators();
}

// ///////////////////////////////
// transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;

// transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;

var filterBtns = document.querySelectorAll(".portfolio-filter");
var gridItems = document.querySelectorAll(".portfolio-item");

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function (e) {
    console.log(e.currentTarget);
    var filter = e.currentTarget.getAttribute("data-filter");
    console.log(filter);

    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );

      filterBtns[j].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      //    bg-slate-100 dark:hover:bg-slate-700 active bg-linear-to-r from-primary to-secondary text-white shadow-lg shadow-primary/50
    }
    e.currentTarget.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
    e.currentTarget.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "shadow-lg",
      "shadow-primary/50",
    );
    for (let i = 0; i < gridItems.length; i++) {
      gridItems[i].style.transition = "opacity 0.3s, transform 0.3s";
      gridItems[i].style.transform = "scale(0.8)";
      gridItems[i].style.opacity = "0";
      setTimeout(() => {
        gridItems[i].style.display = "none";
      }, 400);

      var category = gridItems[i].getAttribute("data-category");
      if (filter == category || filter == "all") {
        setTimeout(() => {
          gridItems[i].style.display = "block";
          setTimeout(() => {
            gridItems[i].style.transition = "opacity 0.3s, transform 0.3s";
            gridItems[i].style.transform = "scale(1)";
            gridItems[i].style.opacity = "1";
          }, 100);
        }, 400);
      }
    }
  });
}

// 3  4

// transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;

// transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;


// *======================Open SideBar===========================

document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    this.classList.toggle("show");
  });
// *Toggle fonts

var fontsBtn = document.querySelectorAll(".my-fonts button");

if (localStorage.getItem("font")) {
  var currentFont = localStorage.getItem("font");

  fontsBtn.forEach((btn) => {
    document.body.classList.remove(`font-${btn.getAttribute("data-font")}`);

    if (btn.getAttribute("data-font") == currentFont)
      document.body.classList.add(`font-${btn.getAttribute("data-font")}`);
  });
    if (currentFont == "font-alexandria") {
      document.body.classList.remove("font-cairo");
      document.body.classList.remove("font-tajawal");
      document.body.classList.add("font-alexandria");
    } else if (currentFont == "font-tajawal") {
      document.body.classList.remove("font-cairo");
      document.body.classList.add("font-tajawal");
      document.body.classList.remove("font-alexandria");
    }
    if (currentFont == "font-cairo") {
      document.body.classList.add("font-cairo");
      document.body.classList.remove("font-tajawal");
      document.body.classList.remove("font-alexandria");
    }

  fontsBtn.forEach((btn) => {
    if (btn.getAttribute("data-font") == currentFont) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

for (let i = 0; i < fontsBtn.length; i++) {
  fontsBtn[i].addEventListener("click", () => {
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");
    for (let x = 0; x < fontsBtn.length; x++) {
      fontsBtn[x].classList.remove("active");
    }

    fontsBtn[i].classList.add("active");
    document.body.classList.add(
      `font-${fontsBtn[i].getAttribute("data-font")}`
    );
    localStorage.setItem("font", fontsBtn[i].getAttribute("data-font"));
  });
}
// *======================Theme===========================
var colorsGrid = document.getElementById("theme-colors-grid");

let themes = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];

themes.forEach((color) => {
  let btn = document.createElement("button");

  btn.className = "w-10 h-10 rounded-full border-2 border-whire";
  btn.style.backgroundColor = color.primary;
  colorsGrid.appendChild(btn);

  btn.addEventListener("click", () => {
    setColors(color);
    localStorage.setItem("themes", JSON.stringify(color));
  });
});
if (localStorage.getItem("themes")) {
  var crrentColor = JSON.parse(localStorage.getItem("theme"));
  setColors(crrentColor);
}
function setColors(colors) {
  document.documentElement.style.setProperty("--color-primary", colors.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors.secondary
  );
  document.documentElement.style.setProperty("--color-accent", colors.accent);
}

/////////////////////////////////////////////////////////////
//scroll to top button
var scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  //   console.log(document.body.scrollTop);

  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
  // Scroll to top when clicking the button

  // 2. Click logic to slide back up to the top
  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});