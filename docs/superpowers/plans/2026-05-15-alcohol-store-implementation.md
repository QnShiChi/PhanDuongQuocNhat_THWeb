# Alcohol Store Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive multi-page alcoholic beverage storefront with category filtering, search, sorting, favorites, light/dark theme support, and a reusable product detail page using HTML, CSS, JavaScript, and Bootstrap.

**Architecture:** The site uses four HTML pages for navigation, one shared stylesheet for the visual system, one shared product data file, and one shared application script for rendering, filtering, search, sorting, favorites persistence, navigation state, contact form validation, and theme persistence. Product detail content is loaded client-side from a query-string ID so we keep a multi-page site without duplicating product-detail markup for every product. All visible copy is written in Vietnamese with proper diacritics and saved in UTF-8.

**Tech Stack:** HTML5, CSS3, JavaScript, Bootstrap 5 via CDN

---

## File Structure

- Create: `index.html`
- Create: `about.html`
- Create: `contact.html`
- Create: `product-detail.html`
- Create: `assets/css/style.css`
- Create: `assets/js/products.js`
- Create: `assets/js/app.js`
- Reference: `images/banner/`
- Reference: `images/ruouvang/`
- Reference: `images/ruoumanh/`
- Reference: `images/bia/`
- Reference: `DESIGN.md`
- Reference: `docs/superpowers/specs/2026-05-15-alcohol-store-design.md`

### Responsibility Map

- `index.html`: homepage shell with header, carousel, filter UI, product grid mount point, and footer
- `about.html`: static brand story and value proposition page
- `contact.html`: contact details plus client-side validated form
- `product-detail.html`: reusable detail shell with product detail mount point
- `assets/css/style.css`: custom theme, layout, responsive CSS Grid, cards, footer, and page-specific styling
- `assets/js/products.js`: shared product dataset with category and detail metadata
- `assets/js/app.js`: rendering, filtering, search, sorting, favorites, product lookup, nav state, form validation, and theme switching
- `images/*`: local image sources for banner and product cards
- All HTML/JS content strings: Vietnamese with proper accents
- Header on every page: includes icon-only theme toggle aligned to the far-right side

### Task 1: Create Shared Product Data

**Files:**
- Create: `assets/js/products.js`
- Reference: `docs/superpowers/specs/2026-05-15-alcohol-store-design.md`

- [ ] **Step 1: Create the product data file with 9 sample products**

```js
const PRODUCTS = [
  {
    id: "vang-do-bordeaux",
    name: "Vang Đỏ Bordeaux Reserve",
    category: "Rượu vang",
    price: "890.000đ",
    image: "images/ruouvang/ruouvang1.jpg",
    shortDescription: "Vị vang đỏ cân bằng với hương trái đỏ và hậu vị mềm.",
    description: "Chai vang đỏ phong cách cổ điển, phù hợp cho tiệc tối và các bữa ăn có thịt đỏ.",
    origin: "Pháp",
    alcohol: "13.5%",
    volume: "750ml",
    serving: "Dùng ngon hơn khi ướp mát 16-18 độ C"
  }
];
```

- [ ] **Step 2: Expand the file to include all categories**

```js
const PRODUCTS = [
  { id: "vang-do-bordeaux", name: "Vang Đỏ Bordeaux Reserve", category: "Rượu vang", price: "890.000đ", image: "images/ruouvang/ruouvang1.jpg", shortDescription: "Vị vang đỏ cân bằng với hương trái đỏ và hậu vị mềm.", description: "Chai vang đỏ phong cách cổ điển, phù hợp cho tiệc tối và các bữa ăn có thịt đỏ.", origin: "Pháp", alcohol: "13.5%", volume: "750ml", serving: "Dùng ngon hơn khi ướp mát 16-18 độ C" },
  { id: "vang-trang-chardonnay", name: "Vang Trắng Chardonnay", category: "Rượu vang", price: "720.000đ", image: "images/ruouvang/ruouvang2.jpg", shortDescription: "Vị tươi mát, thơm trái cây vàng và hoa trắng.", description: "Dòng vang trắng dễ uống, phù hợp với hải sản và bữa tối nhẹ.", origin: "Úc", alcohol: "12.5%", volume: "750ml", serving: "Dùng lạnh 8-10 độ C" },
  { id: "vang-hong-rose", name: "Vang Hồng Rose Premium", category: "Rượu vang", price: "650.000đ", image: "images/ruouvang/ruouvang1.jpg", shortDescription: "Màu sắc thanh lịch, hương dâu và cam quýt nhẹ.", description: "Lựa chọn phù hợp cho tiệc nhẹ, dễ uống và hiện đại.", origin: "Ý", alcohol: "12%", volume: "750ml", serving: "Dùng lạnh 8-12 độ C" },
  { id: "whisky-single-malt", name: "Whisky Single Malt 12", category: "Rượu mạnh", price: "1.450.000đ", image: "images/ruoumanh/ruoumanh-1.jpg", shortDescription: "Hương gỗ sồi, khói nhẹ và vị sâu bền.", description: "Dòng whisky đậm đà dành cho người yêu phong cách trưởng thành.", origin: "Scotland", alcohol: "40%", volume: "700ml", serving: "Dùng với đá hoặc neat" },
  { id: "vodka-platinum", name: "Vodka Platinum", category: "Rượu mạnh", price: "980.000đ", image: "images/ruoumanh/ruoumanh-2.jpg", shortDescription: "Vị sạch, mịn và dễ pha chế cocktail.", description: "Lựa chọn linh hoạt cho các bữa tiệc và pha chế sáng tạo.", origin: "Nga", alcohol: "40%", volume: "700ml", serving: "Ngon hơn khi dùng rất lạnh" },
  { id: "rum-gold", name: "Rum Gold Caribbean", category: "Rượu mạnh", price: "1.120.000đ", image: "images/ruoumanh/ruoumanh-1.jpg", shortDescription: "Mùi caramel, vani và gia vị ấm.", description: "Phong cách rum ngọt hậu, phù hợp nhâm nhi và pha cocktail.", origin: "Caribbean", alcohol: "38%", volume: "750ml", serving: "Dùng với đá hoặc cocktail" },
  { id: "bia-lager-premium", name: "Bia Lager Premium", category: "Bia", price: "45.000đ", image: "images/bia/bia-1.jpg", shortDescription: "Vị nhẹ, mát lạnh và dễ uống mỗi ngày.", description: "Dòng lager cổ điển với hậu vị sạch và cân bằng.", origin: "Đức", alcohol: "5%", volume: "330ml", serving: "Dùng lạnh 4-6 độ C" },
  { id: "bia-ipa-craft", name: "Bia IPA Craft", category: "Bia", price: "69.000đ", image: "images/bia/bia-2.jpg", shortDescription: "Mùi hoa bia nổi bật, vị đắng nhẹ và thơm sâu.", description: "Bia craft dành cho người thích hương vị mạnh mẽ và cá tính.", origin: "Mỹ", alcohol: "6.8%", volume: "330ml", serving: "Dùng lạnh 6-8 độ C" },
  { id: "bia-stout-black", name: "Bia Stout Black", category: "Bia", price: "72.000đ", image: "images/bia/bia-1.jpg", shortDescription: "Mùi cà phê rang và sô cô la đen rất rõ.", description: "Dòng stout đậm vị, hợp với những ai thích chất bia dày dặn.", origin: "Ireland", alcohol: "6%", volume: "330ml", serving: "Dùng mát 8-10 độ C" }
];
```

- [ ] **Step 3: Export the dataset for browser usage**

```js
window.PRODUCTS = PRODUCTS;
```

- [ ] **Step 4: Manually verify the file loads in the browser console later**

Run: open a page that includes `assets/js/products.js`, then evaluate `window.PRODUCTS.length`
Expected: `9`

### Task 2: Build The Homepage Markup

**Files:**
- Create: `index.html`
- Reference: `assets/js/products.js`
- Reference: `assets/js/app.js`
- Reference: `assets/css/style.css`

- [ ] **Step 1: Create the base document and include Bootstrap/CDN assets**

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Luxury Spirits | Trang chu</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body data-page="home">
```

- [ ] **Step 2: Keep all visible HTML copy in Vietnamese with proper accents**

```html
<a class="navbar-brand brand-mark" href="index.html">Tinh Hoa Rượu Việt</a>
<li class="nav-item"><a class="nav-link" href="index.html">Trang chủ</a></li>
<li class="nav-item"><a class="nav-link" href="about.html">Giới thiệu</a></li>
<li class="nav-item"><a class="nav-link" href="contact.html">Liên hệ</a></li>
```

- [ ] **Step 3: Add the shared header and responsive navigation**

```html
<header class="site-header sticky-top">
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand brand-mark" href="index.html">Luxury Spirits</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li class="nav-item"><a class="nav-link" href="index.html">Trang chủ</a></li>
          <li class="nav-item"><a class="nav-link" href="about.html">Giới thiệu</a></li>
          <li class="nav-item"><a class="nav-link" href="contact.html">Liên hệ</a></li>
        </ul>
      </div>
    </div>
  </nav>
</header>
```

- [ ] **Step 4: Add the hero carousel and product section mount points**

```html
<main>
  <section class="hero-section">
    <div id="heroCarousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner">
        <div class="carousel-item active">
          <div class="hero-slide hero-slide-wine">
            <div class="container hero-content">
              <span class="eyebrow">Bộ sưu tập đặc sắc</span>
              <h1>Rượu vang cao cấp cho những bữa tiệc đáng nhớ</h1>
              <p>Khám phá những chai rượu được tuyển chọn kỹ lưỡng từ các vùng nổi tiếng.</p>
              <a href="#products" class="btn btn-brand">Xem sản phẩm</a>
            </div>
          </div>
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"></button>
      <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"></button>
    </div>
  </section>

  <section class="product-section py-5" id="products">
    <div class="container">
      <div class="section-heading">
        <span class="eyebrow">Danh mục nổi bật</span>
        <h2>Chọn loại đồ uống phù hợp với phong cách của bạn</h2>
      </div>
      <div class="filter-bar" id="filterBar"></div>
      <div class="product-grid" id="productGrid"></div>
    </div>
  </section>
</main>
```

- [ ] **Step 5: Add the shared footer and scripts**

```html
<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <div class="brand-mark footer-brand">Tinh Hoa Rượu Việt</div>
      <p>Không gian mua sắm rượu vang, rượu mạnh và bia theo phong cách hiện đại.</p>
    </div>
    <div>
      <h3>Điều hướng</h3>
      <a href="index.html">Trang chủ</a>
      <a href="about.html">Giới thiệu</a>
      <a href="contact.html">Liên hệ</a>
    </div>
    <div>
      <h3>Thông tin</h3>
      <p>Hotline: 0123 456 789</p>
      <p>Email: hello@luxuryspirits.vn</p>
      <p>Địa chỉ: 123 Nguyễn Huệ, Quận 1, TP.HCM</p>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">© 2026 Luxury Spirits. All rights reserved.</div>
  </div>
</footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/products.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
```

- [ ] **Step 6: Open the homepage in a browser**

Run: open `index.html`
Expected: page renders with navbar, carousel shell, product section placeholders, and footer without broken HTML structure

- [ ] **Step 7: Use local banner images in CSS or inline styling**

```html
<div class="hero-slide hero-slide-wine">
```

```css
.hero-slide-wine {
  background-image: linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url("../../images/banner/bannerruou-1.jpg");
}
```

### Task 3: Build Static About And Contact Pages

**Files:**
- Create: `about.html`
- Create: `contact.html`
- Reference: `assets/css/style.css`
- Reference: `assets/js/app.js`

- [ ] **Step 1: Create `about.html` using the shared header/footer pattern**

```html
<body data-page="about">
  <header class="site-header">...</header>
  <main>
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="eyebrow">Giới thiệu</span>
        <h1>Cửa hàng đồ uống có cồn được tuyển chọn kỹ lưỡng</h1>
        <p>Chúng tôi tập trung vào chất lượng, trải nghiệm và gu thưởng thức hiện đại.</p>
      </div>
    </section>
  </main>
  <footer class="site-footer">...</footer>
</body>
```

- [ ] **Step 2: Fill the About page with 3 content sections**

```html
<section class="content-section">
  <div class="container two-column">
    <div>
      <h2>Câu chuyện thương hiệu</h2>
      <p>Tinh Hoa Rượu Việt được xây dựng để mang đến những lựa chọn rượu và bia phù hợp cho tiệc, quà tặng và thưởng thức cá nhân.</p>
    </div>
    <div class="info-card">
      <h3>Giá trị cốt lõi</h3>
      <p>Tuyển chọn kỹ, thông tin rõ ràng, trải nghiệm mua sắm dễ dàng.</p>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Create `contact.html` with contact blocks and a form**

```html
<body data-page="contact">
  <main>
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="eyebrow">Liên hệ</span>
        <h1>Kết nối với cửa hàng để được tư vấn nhanh hơn</h1>
      </div>
    </section>
    <section class="content-section">
      <div class="container contact-layout">
        <div class="contact-panel">
          <h2>Thông tin liên hệ</h2>
          <p>Hotline: 0123 456 789</p>
          <p>Email: hello@luxuryspirits.vn</p>
          <p>Giờ mở cửa: 08:00 - 22:00</p>
        </div>
        <form class="contact-form" id="contactForm" novalidate>
          <input type="text" name="name" placeholder="Họ và tên">
          <input type="email" name="email" placeholder="Email">
          <input type="text" name="subject" placeholder="Chủ đề">
          <textarea name="message" rows="5" placeholder="Nội dung"></textarea>
          <button type="submit" class="btn btn-brand">Gửi liên hệ</button>
          <p class="form-message" id="formMessage"></p>
        </form>
      </div>
    </section>
  </main>
</body>
```

- [ ] **Step 4: Open both pages in a browser**

Run: open `about.html` and `contact.html`
Expected: both pages load with working navigation links and visible content sections

### Task 4: Build The Shared Product Detail Page

**Files:**
- Create: `product-detail.html`
- Reference: `assets/js/products.js`
- Reference: `assets/js/app.js`

- [ ] **Step 1: Create the detail page shell**

```html
<body data-page="detail">
  <header class="site-header">...</header>
  <main>
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="eyebrow">Chi tiết sản phẩm</span>
        <h1>Thông tin sản phẩm</h1>
      </div>
    </section>
    <section class="content-section">
      <div class="container" id="productDetail"></div>
    </section>
  </main>
  <footer class="site-footer">...</footer>
</body>
```

- [ ] **Step 2: Define the target HTML structure that JavaScript will render**

```html
<article class="detail-layout">
  <div class="detail-media">
    <img src="..." alt="...">
  </div>
  <div class="detail-content">
    <span class="product-category">Rượu vang</span>
    <h2>Tên sản phẩm</h2>
    <p class="detail-price">890.000đ</p>
    <p>Mô tả ngắn</p>
    <div class="detail-specs">
      <div><strong>Xuất xứ:</strong> Pháp</div>
      <div><strong>Nồng độ:</strong> 13.5%</div>
      <div><strong>Dung tích:</strong> 750ml</div>
      <div><strong>Gợi ý dùng:</strong> Dùng ngon hơn khi ướp mát 16-18 độ C</div>
    </div>
    <a class="btn btn-brand" href="index.html#products">Quay lại sản phẩm</a>
  </div>
</article>
```

- [ ] **Step 3: Define the invalid-product fallback**

```html
<div class="empty-state">
  <h2>Không tìm thấy sản phẩm</h2>
  <p>Sản phẩm bạn chọn không tồn tại hoặc đã được cập nhật.</p>
  <a class="btn btn-brand" href="index.html">Về trang chủ</a>
</div>
```

- [ ] **Step 4: Open the page shell in a browser**

Run: open `product-detail.html`
Expected: hero and empty detail mount point render before JavaScript content is attached

### Task 5: Implement Shared Styling

**Files:**
- Create: `assets/css/style.css`
- Reference: `DESIGN.md`

- [ ] **Step 1: Add theme tokens and global resets**

```css
:root {
  --bg-dark: #050505;
  --bg-light: #f5f5f0;
  --surface: #ffffff;
  --text-main: #111111;
  --text-soft: #606060;
  --line: #d4d4d4;
  --brand: #76b900;
  --brand-dark: #5a8d00;
  --radius: 4px;
  --shadow-soft: 0 18px 45px rgba(0, 0, 0, 0.08);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Barlow", sans-serif;
  background: var(--bg-light);
  color: var(--text-main);
}
```

- [ ] **Step 2: Add header, button, hero, and footer styling**

```css
.site-header,
.site-footer,
.page-hero,
.hero-slide::before {
  background: var(--bg-dark);
}

.brand-mark,
.nav-link,
.site-footer,
.page-hero {
  color: #fff;
}

.btn-brand {
  background: var(--brand);
  color: #000;
  border: 1px solid var(--brand);
  border-radius: var(--radius);
  font-weight: 700;
  padding: 0.85rem 1.4rem;
}

.btn-brand:hover,
.btn-brand:focus {
  background: var(--brand-dark);
  color: #000;
}
```

- [ ] **Step 3: Add product grid, cards, filter bar, and detail layout styling**

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
}

.product-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.filter-btn.active {
  background: var(--bg-dark);
  color: #fff;
  border-color: var(--bg-dark);
}
```

- [ ] **Step 4: Add responsive breakpoints**

```css
@media (max-width: 991.98px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 575.98px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 5: Open each page and visually inspect the shared theme**

Run: open all HTML pages
Expected: consistent dark frame, green actions, light body, bordered cards, and readable mobile layouts

### Task 6: Implement Rendering, Filtering, And Detail Logic

**Files:**
- Create: `assets/js/app.js`
- Reference: `assets/js/products.js`

- [ ] **Step 1: Add shared helpers for query params and active nav state**

```js
const productGrid = document.querySelector("#productGrid");
const filterBar = document.querySelector("#filterBar");
const productDetail = document.querySelector("#productDetail");

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const isActive =
      (page === "home" && href === "index.html") ||
      (page === "about" && href === "about.html") ||
      (page === "contact" && href === "contact.html");
    link.classList.toggle("active", isActive);
  });
}
```

- [ ] **Step 2: Add homepage rendering and filter UI**

```js
const FILTERS = ["Tất cả", "Rượu vang", "Rượu mạnh", "Bia"];

function renderFilters(activeFilter = "Tất cả") {
  if (!filterBar) return;
  filterBar.innerHTML = FILTERS.map((filter) => `
    <button class="filter-btn ${filter === activeFilter ? "active" : ""}" data-filter="${filter}">
      ${filter}
    </button>
  `).join("");
}

function renderProducts(filter = "Tất cả") {
  if (!productGrid) return;
  const items = filter === "Tất cả"
    ? window.PRODUCTS
    : window.PRODUCTS.filter((product) => product.category === filter);

  productGrid.innerHTML = items.map((product) => `
    <article class="product-card">
      <a class="product-image-link" href="product-detail.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}" class="product-image">
      </a>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
        <p>${product.shortDescription}</p>
        <div class="product-meta">
          <strong>${product.price}</strong>
          <a class="btn btn-brand" href="product-detail.html?id=${product.id}">Xem chi tiết</a>
        </div>
      </div>
    </article>
  `).join("");
}
```

- [ ] **Step 3: Add filter interaction wiring**

```js
function bindFilters() {
  if (!filterBar) return;
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const nextFilter = button.dataset.filter;
    renderFilters(nextFilter);
    renderProducts(nextFilter);
  });
}
```

- [ ] **Step 4: Add product detail rendering**

```js
function renderProductDetail() {
  if (!productDetail) return;
  const id = getQueryParam("id");
  const product = window.PRODUCTS.find((item) => item.id === id);

  if (!product) {
    productDetail.innerHTML = `
      <div class="empty-state">
        <h2>Không tìm thấy sản phẩm</h2>
        <p>Sản phẩm bạn chọn không tồn tại hoặc đã được cập nhật.</p>
        <a class="btn btn-brand" href="index.html">Về trang chủ</a>
      </div>
    `;
    return;
  }

  productDetail.innerHTML = `
    <article class="detail-layout">
      <div class="detail-media">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="detail-content">
        <span class="product-category">${product.category}</span>
        <h2>${product.name}</h2>
        <p class="detail-price">${product.price}</p>
        <p>${product.description}</p>
        <div class="detail-specs">
          <div><strong>Xuất xứ:</strong> ${product.origin}</div>
          <div><strong>Nồng độ:</strong> ${product.alcohol}</div>
          <div><strong>Dung tích:</strong> ${product.volume}</div>
          <div><strong>Gợi ý dùng:</strong> ${product.serving}</div>
        </div>
        <a class="btn btn-brand" href="index.html#products">Quay lại sản phẩm</a>
      </div>
    </article>
  `;
}
```

- [ ] **Step 5: Add contact form validation and app bootstrap**

```js
function bindContactForm() {
  const form = document.querySelector("#contactForm");
  const message = document.querySelector("#formMessage");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());
    const hasEmptyField = Object.values(values).some((value) => !String(value).trim());

    if (hasEmptyField) {
      message.textContent = "Vui lòng điền đầy đủ thông tin trước khi gửi.";
      message.className = "form-message error";
      return;
    }

    message.textContent = "Thông tin của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ sớm.";
    message.className = "form-message success";
    form.reset();
  });
}

function init() {
  setActiveNav();
  renderFilters();
  renderProducts();
  bindFilters();
  renderProductDetail();
  bindContactForm();
}

document.addEventListener("DOMContentLoaded", init);
```

- [ ] **Step 6: Manually verify interactive behavior**

Run: open `index.html`, click each filter, then open `product-detail.html?id=vang-do-bordeaux`
Expected: filters update visible cards, detail page shows the selected product, invalid IDs show fallback content

### Task 7: Finish Carousel Content And Homepage Supporting Sections

**Files:**
- Modify: `index.html`
- Reference: `assets/css/style.css`

- [ ] **Step 1: Add all 3 carousel slides**

```html
<div class="carousel-item">
  <div class="hero-slide hero-slide-spirits">
    <div class="container hero-content">
      <span class="eyebrow">Tinh hoa quốc tế</span>
      <h2>Rượu mạnh dành cho những trải nghiệm đầy bản lĩnh</h2>
      <p>Whisky, vodka và rum được chọn để tôn vinh những khoảnh khắc đặc biệt.</p>
      <a href="#products" class="btn btn-brand">Khám phá ngay</a>
    </div>
  </div>
</div>
<div class="carousel-item">
  <div class="hero-slide hero-slide-beer">
    <div class="container hero-content">
      <span class="eyebrow">Chill mỗi ngày</span>
      <h2>Bộ sưu tập bia nhập khẩu và craft đầy cá tính</h2>
      <p>Từ lager dễ uống đến stout đậm đà cho những buổi gặp gỡ bạn bè.</p>
      <a href="#products" class="btn btn-brand">Xem danh mục bia</a>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Map each slide to local banner imagery**

```css
.hero-slide-wine {
  background-image: linear-gradient(rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.58)), url("../../images/banner/bannerruou-1.jpg");
}

.hero-slide-spirits {
  background-image: linear-gradient(rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.58)), url("../../images/banner/bannerruou2.jpg");
}

.hero-slide-beer {
  background-image: linear-gradient(rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.58)), url("../../images/banner/bannerruou-1.jpg");
}
```

- [ ] **Step 3: Add a short supporting introduction strip above the grid**

```html
<div class="intro-strip">
  <p>Từ những chai vang thanh lịch đến bia craft đầy cá tính, mỗi sản phẩm đều được chọn để mang lại trải nghiệm thưởng thức rõ ràng và hiện đại.</p>
</div>
```

- [ ] **Step 4: Re-open the homepage and inspect slide transitions**

Run: open `index.html` and use carousel controls
Expected: all slides display readable text and CTA buttons over the background imagery

### Task 8: Final Verification Pass

**Files:**
- Verify: `index.html`
- Verify: `about.html`
- Verify: `contact.html`
- Verify: `product-detail.html`
- Verify: `assets/css/style.css`
- Verify: `assets/js/products.js`
- Verify: `assets/js/app.js`

- [ ] **Step 1: Verify navigation flow**

Run: open each page and click `Trang chu`, `Gioi thieu`, `Lien he`
Expected: navigation works and active link styling matches the current page

- [ ] **Step 2: Verify responsive layouts**

Run: use browser responsive mode for widths `1200px`, `768px`, and `390px`
Expected: homepage grid becomes `4/2/1` columns, navbar collapses on smaller widths, footer stacks cleanly

- [ ] **Step 3: Verify detail-page fallback**

Run: open `product-detail.html?id=khong-ton-tai`
Expected: fallback message and return button appear instead of blank content

- [ ] **Step 4: Verify contact form behavior**

Run: submit the form once with missing fields and once with all fields filled
Expected: missing fields show error message; complete form shows success message

- [ ] **Step 5: Record completion notes**

```text
Completed pages: index, about, contact, product-detail
Completed interactions: filter, detail lookup, nav state, form validation
Manual checks: desktop, tablet, mobile, invalid detail id
```

### Task 9: Add Light/Dark Theme Support

**Files:**
- Modify: `index.html`
- Modify: `about.html`
- Modify: `contact.html`
- Modify: `product-detail.html`
- Modify: `assets/css/style.css`
- Modify: `assets/js/app.js`
- Test: `tests/app.test.js`

- [ ] **Step 1: Add failing tests for theme preference logic**

```js
test("getPreferredTheme returns saved theme when available", () => {
  const result = getPreferredTheme("dark", false);
  assert.equal(result, "dark");
});

test("getPreferredTheme falls back to system dark preference", () => {
  const result = getPreferredTheme(null, true);
  assert.equal(result, "dark");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/app.test.js`
Expected: FAIL because `getPreferredTheme` is not implemented yet

- [ ] **Step 3: Add the theme toggle button to each page header**

```html
<div class="header-actions">
  <button
    class="theme-toggle"
    id="themeToggle"
    type="button"
    aria-label="Chuyển chế độ sáng tối"
    title="Chuyển chế độ sáng tối"
  >
    <span class="theme-toggle-icon" aria-hidden="true">☀</span>
  </button>
</div>
```

- [ ] **Step 4: Keep the toggle at the far-right side of the header**

```html
<div class="collapse navbar-collapse" id="mainNav">
  <ul class="navbar-nav ms-auto align-items-lg-center">
    ...
  </ul>
</div>
<div class="header-actions ms-lg-3">
  ...
</div>
```

- [ ] **Step 5: Add theme token layers in CSS**

```css
:root {
  --header-bg: #ffffff;
  --header-text: #111111;
  --body-bg: #f3f1ea;
  --card-bg: #ffffff;
  --panel-bg: #ffffff;
}

html[data-theme="dark"] {
  --header-bg: #050505;
  --header-text: #ffffff;
  --body-bg: #101010;
  --card-bg: #171717;
  --panel-bg: #111111;
}
```

- [ ] **Step 6: Style the icon-only toggle**

```css
.header-actions {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.theme-toggle {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: transparent;
  color: var(--header-text);
}
```

- [ ] **Step 7: Implement theme preference helpers in JavaScript**

```js
function getPreferredTheme(savedTheme, prefersDark) {
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return prefersDark ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}
```

- [ ] **Step 8: Add initialization and persistence**

```js
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = getPreferredTheme(savedTheme, prefersDark);
  applyTheme(theme);
}
```

- [ ] **Step 9: Add toggle button behavior**

```js
function bindThemeToggle() {
  const button = document.querySelector("#themeToggle");
  if (!button) return;

  button.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  });
}
```

- [ ] **Step 10: Run test to verify it passes**

Run: `node --test tests/app.test.js`
Expected: PASS including theme logic tests

- [ ] **Step 11: Manually verify theme behavior**

Run: open `index.html`, click the theme toggle, reload the page, then open the other pages
Expected: toggle stays at the far-right side of header, theme changes immediately, and saved theme persists across pages and reloads

### Task 10: Add Search, Sort, And Favorites

**Files:**
- Modify: `index.html`
- Modify: `product-detail.html`
- Modify: `assets/css/style.css`
- Modify: `assets/js/app.js`
- Test: `tests/app.test.js`

- [ ] **Step 1: Add failing tests for sort and favorites helpers**

```js
test("sortProducts sorts by ascending price", () => {
  const items = sortProducts(PRODUCTS, "Giá tăng dần");
  assert.equal(items[0].price, "45.000đ");
});

test("toggleFavoriteId removes an existing favorite", () => {
  const result = toggleFavoriteId(["a", "b"], "a");
  assert.deepEqual(result, ["b"]);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/app.test.js`
Expected: FAIL because sorting/favorites helpers are not implemented yet

- [ ] **Step 3: Add the product tools bar to the homepage**

```html
<div class="product-tools">
  <input type="search" id="searchInput" placeholder="Tìm kiếm sản phẩm">
  <select id="sortSelect">
    <option>Mặc định</option>
    <option>Tên A-Z</option>
    <option>Giá tăng dần</option>
    <option>Giá giảm dần</option>
  </select>
  <button type="button" id="favoritesToggle">Chỉ xem yêu thích</button>
</div>
```

- [ ] **Step 4: Add favorite button markup to product cards and detail page**

```html
<button class="favorite-btn" data-id="vang-do-bordeaux" type="button" aria-label="Thêm vào yêu thích">♥</button>
```

- [ ] **Step 5: Add shared styles for search, sort, and favorite controls**

```css
.product-tools {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr auto;
  gap: 1rem;
}

.favorite-btn.active {
  color: #ffffff;
  background: var(--brand);
}
```

- [ ] **Step 6: Implement helper functions for price parsing, sorting, and favorites**

```js
function parsePrice(priceText) {
  return Number(priceText.replace(/[^\d]/g, ""));
}

function sortProducts(products, sortOption) {
  ...
}

function toggleFavoriteId(ids, id) {
  ...
}
```

- [ ] **Step 7: Add localStorage-backed favorites persistence**

```js
const FAVORITES_STORAGE_KEY = "alcohol-store-favorites";

function getStoredFavorites() {
  ...
}

function setStoredFavorites(ids) {
  ...
}
```

- [ ] **Step 8: Create a single render pipeline for category, search, favorites, and sort**

```js
function getVisibleProducts(products, state) {
  const byCategory = getFilteredProducts(products, state.filter);
  const bySearch = ...
  const byFavorites = ...
  return sortProducts(byFavorites, state.sort);
}
```

- [ ] **Step 9: Bind homepage search, sort, and favorites-only interactions**

```js
searchInput.addEventListener("input", ...);
sortSelect.addEventListener("change", ...);
favoritesToggle.addEventListener("click", ...);
```

- [ ] **Step 10: Bind favorite toggles on homepage and detail page**

```js
document.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-btn");
  ...
});
```

- [ ] **Step 11: Add empty-state handling for no matching products**

```js
if (!items.length) {
  productGrid.innerHTML = `<div class="empty-state">...</div>`;
}
```

- [ ] **Step 12: Run test to verify it passes**

Run: `node --test tests/app.test.js`
Expected: PASS including sorting and favorites helper tests

- [ ] **Step 13: Manually verify the new product tools**

Run: open `index.html`, search by name, change sort order, toggle favorites, reload page, and open a detail page
Expected: all tools work together, favorites persist, and detail page favorite state matches homepage state

## Self-Review

- Spec coverage check: homepage, navigation, responsive grid, filter, about, contact, footer, product detail, and error handling all map to tasks above.
- Placeholder scan: no `TODO`, `TBD`, or undefined “handle appropriately” instructions remain.
- Type consistency: product object property names stay consistent across `products.js` and `app.js`.
