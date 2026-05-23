// Menu data structure
var menuLinks = [
  { text: "about", href: "/about" },
  {
    text: "catalog",
    href: "#",
    subLinks: [
      { text: "all", href: "/catalog/all" },
      { text: "top selling", href: "/catalog/top" },
      { text: "search", href: "/catalog/search" },
    ],
  },
  {
    text: "orders",
    href: "#",
    subLinks: [
      { text: "new", href: "/orders/new" },
      { text: "pending", href: "/orders/pending" },
      { text: "history", href: "/orders/history" },
    ],
  },
  {
    text: "account",
    href: "#",
    subLinks: [
      { text: "profile", href: "/account/profile" },
      { text: "sign out", href: "/account/signout" },
    ],
  },
];

const mainEl = document.querySelector("main");
mainEl.style.backgroundColor = "var(--main-bg)";
const newH1 = document.createElement("h1");
newH1.textContent = "DOM Manipulation";
mainEl.appendChild(newH1);
mainEl.classList.add("flex-ctr");

const topMenuEl = document.querySelector("#top-menu");
topMenuEl.style.height = "100%";
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");

menuLinks.forEach((link) => {
  const a = document.createElement("a");
  a.href = link.href;
  a.textContent = link.text;
  topMenuEl.appendChild(a);
});

/////////////////////////////////////////////////////////////////////////////////////
const subMenuEl = document.getElementById("sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");

subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";

const topMenuLinks = topMenuEl.querySelectorAll("a");
topMenuEl.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.tagName !== "A") return;
  console.log(e.target.textContent);

  const linkData = menuLinks.find((link) => link.text === e.target.textContent);
  const isActive = e.target.classList.contains("active");
  topMenuLinks.forEach((link) => link.classList.remove("active"));

  subMenuEl.style.top = "0";

  if (!isActive) {
    e.target.classList.add("active");
  }
  if (linkData.subLinks) {
    subMenuEl.style.top = "100%";
    subMenuEl.innerHTML = "";

    linkData.subLinks.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.text;

      subMenuEl.appendChild(a);
    });
  } else {
    newH1.textContent = linkData.text;
  }
});

subMenuEl.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.tagName !== "A") return;
  console.log(e.target.textContent);

  subMenuEl.style.top = "0";
  topMenuLinks.forEach((link) => link.classList.remove("active"));

  newH1.textContent = e.target.textContent;
});
