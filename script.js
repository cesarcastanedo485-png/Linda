/*
  Content checklist for final pass:
  - Confirm official brand name display.
  - Confirm contact links and preferred social platform handles.
  - Confirm final product titles and pricing.
*/

const siteContent = {
  brandName: "Linda Marie Creations",
  socialHandle: "@mzdivia_creations",
  aboutText:
    "Linda Marie designs custom pieces for school spirit, celebration gifts, and everyday accessories. Orders are handcrafted in small batches so each item feels personal and ready to gift."
};

const products = [
  { name: "Custom T-Shirt", price: "$28", tone: "linear-gradient(135deg, #c4eff7, #f9d8df)" },
  { name: "Glitter Tumbler", price: "$32", tone: "linear-gradient(135deg, #f6e3f5, #d5f3fb)" },
  { name: "Baby Reel", price: "$25", tone: "linear-gradient(135deg, #ffe2ec, #ebf7ff)" },
  { name: "Milestone Onesie", price: "$25", tone: "linear-gradient(135deg, #d6f4fa, #ffe6d8)" },
  { name: "Badge Reel", price: "$15", tone: "linear-gradient(135deg, #daefff, #fbe4ef)" },
  { name: "Straw Topper", price: "$10", tone: "linear-gradient(135deg, #d2f6f2, #fff0de)" },
  { name: "Testimonial Set", price: "$18", tone: "linear-gradient(135deg, #ffe2ed, #e6f8ff)" },
  { name: "Pen Set", price: "$18", tone: "linear-gradient(135deg, #fce8f7, #dcf5ff)" }
];

const testimonials = [
  {
    quote:
      "The quality and detail are amazing. My order looked exactly how I imagined it.",
    author: "Happy Customer"
  },
  {
    quote:
      "Fast turnaround and great communication. The custom gift was a total hit.",
    author: "Repeat Buyer"
  },
  {
    quote:
      "From team shirts to accessories, everything felt thoughtful and handmade.",
    author: "Local Supporter"
  }
];

const productGrid = document.getElementById("productGrid");
const testimonialGrid = document.getElementById("testimonialGrid");
const aboutText = document.getElementById("aboutText");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const shopCta = document.getElementById("shopCta");

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-visual" style="background:${product.tone}"></div>
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
      </article>
    `
    )
    .join("");
}

function renderTestimonials() {
  if (!testimonialGrid) return;
  testimonialGrid.innerHTML = testimonials
    .map(
      (item) => `
      <article class="testimonial-card">
        <p>"${item.quote}"</p>
        <strong>- ${item.author}</strong>
      </article>
    `
    )
    .join("");
}

function wireMobileNav() {
  if (!menuToggle || !siteNav) return;

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open");
  });

  siteNav.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function wireSmoothScroll() {
  if (!shopCta) return;

  shopCta.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector("#shop");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function applyContent() {
  document.title = siteContent.brandName;
  if (aboutText) {
    aboutText.textContent = siteContent.aboutText;
  }
}

renderProducts();
renderTestimonials();
applyContent();
wireMobileNav();
wireSmoothScroll();
