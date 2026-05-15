(function (globalScope) {
  const FILTERS = ["Tất cả", "Rượu vang", "Rượu mạnh", "Bia"];
  const THEME_STORAGE_KEY = "alcohol-store-theme";
  const FAVORITES_STORAGE_KEY = "alcohol-store-favorites";
  const THEME_ICONS = {
    light: "☀",
    dark: "☾",
  };

  function getFilteredProducts(products, filter) {
    if (!Array.isArray(products)) {
      return [];
    }

    if (!filter || filter === "Tất cả") {
      return products;
    }

    return products.filter((product) => product.category === filter);
  }

  function findProductById(products, id) {
    if (!Array.isArray(products) || !id) {
      return undefined;
    }

    return products.find((product) => product.id === id);
  }

  function validateContactFormData(values) {
    const hasEmptyField = Object.values(values || {}).some(
      (value) => !String(value || "").trim()
    );

    if (hasEmptyField) {
      return {
        valid: false,
        message: "Vui lòng điền đầy đủ thông tin trước khi gửi.",
      };
    }

    return {
      valid: true,
      message: "Thông tin của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ sớm.",
    };
  }

  function getPreferredTheme(savedTheme, prefersDark) {
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return prefersDark ? "dark" : "light";
  }

  function getNextTheme(currentTheme) {
    return currentTheme === "dark" ? "light" : "dark";
  }

  function parsePrice(priceText) {
    return Number(String(priceText || "").replace(/[^\d]/g, ""));
  }

  function sortProducts(products, sortOption) {
    const items = Array.isArray(products) ? [...products] : [];

    if (sortOption === "Tên A-Z") {
      return items.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }

    if (sortOption === "Giá tăng dần") {
      return items.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }

    if (sortOption === "Giá giảm dần") {
      return items.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    return items;
  }

  function toggleFavoriteId(ids, id) {
    const nextIds = Array.isArray(ids) ? [...ids] : [];

    if (nextIds.includes(id)) {
      return nextIds.filter((item) => item !== id);
    }

    nextIds.push(id);
    return nextIds;
  }

  function normalizeText(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function getQueryParamFromSearch(search, key) {
    return new URLSearchParams(search || "").get(key);
  }

  function getStoredTheme() {
    try {
      return globalScope.localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      globalScope.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      return null;
    }

    return theme;
  }

  function getStoredFavorites() {
    try {
      const raw = globalScope.localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function setStoredFavorites(ids) {
    try {
      globalScope.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(Array.isArray(ids) ? ids : [])
      );
    } catch (error) {
      return [];
    }

    return ids;
  }

  function prefersDarkMode() {
    if (typeof globalScope.matchMedia !== "function") {
      return false;
    }

    return globalScope.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function updateThemeToggle(doc, theme) {
    const toggle = doc.querySelector("#themeToggle");

    if (!toggle) {
      return;
    }

    const icon = toggle.querySelector(".theme-toggle-icon");
    const nextTheme = getNextTheme(theme);
    const nextThemeLabel =
      nextTheme === "dark"
        ? "Chuyển sang chế độ tối"
        : "Chuyển sang chế độ sáng";

    if (icon) {
      icon.textContent =
        theme === "dark" ? THEME_ICONS.light : THEME_ICONS.dark;
    }

    toggle.setAttribute("aria-label", nextThemeLabel);
    toggle.setAttribute("title", nextThemeLabel);
    toggle.dataset.theme = theme;
  }

  function applyTheme(theme, doc) {
    if (!doc || !doc.documentElement) {
      return;
    }

    doc.documentElement.dataset.theme = theme;
    updateThemeToggle(doc, theme);
  }

  function isFavorite(favoriteIds, productId) {
    return Array.isArray(favoriteIds) && favoriteIds.includes(productId);
  }

  function createFavoriteButton(productId, favoriteIds, extraClass) {
    const active = isFavorite(favoriteIds, productId);
    const label = active ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích";

    return `
      <button
        class="favorite-btn ${extraClass || ""} ${active ? "active" : ""}"
        type="button"
        data-id="${escapeHtml(productId)}"
        aria-label="${label}"
        title="${label}"
      >
        <span aria-hidden="true">♥</span>
      </button>
    `;
  }

  function renderFilters(filterBar, activeFilter) {
    if (!filterBar) {
      return;
    }

    filterBar.innerHTML = FILTERS.map(
      (filter) => `
        <button class="filter-btn ${
          filter === activeFilter ? "active" : ""
        }" data-filter="${filter}">
          ${filter}
        </button>
      `
    ).join("");
  }

  function createProductCard(product, favoriteIds) {
    return `
      <article class="product-card">
        ${createFavoriteButton(product.id, favoriteIds, "favorite-btn-card")}
        <a class="product-image-link" href="product-detail.html?id=${encodeURIComponent(
          product.id
        )}">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(
      product.name
    )}" class="product-image">
        </a>
        <div class="product-body">
          <span class="product-category">${escapeHtml(product.category)}</span>
          <h3><a href="product-detail.html?id=${encodeURIComponent(
            product.id
          )}">${escapeHtml(product.name)}</a></h3>
          <p>${escapeHtml(product.shortDescription)}</p>
          <div class="product-meta">
            <strong>${escapeHtml(product.price)}</strong>
            <a class="btn btn-brand" href="product-detail.html?id=${encodeURIComponent(
              product.id
            )}">Xem chi tiết</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderProducts(productGrid, products, favoriteIds) {
    if (!productGrid) {
      return;
    }

    if (!products.length) {
      productGrid.innerHTML = `
        <div class="empty-state product-empty-state">
          <h3>Không tìm thấy sản phẩm phù hợp</h3>
          <p>Hãy thử từ khóa khác, đổi bộ lọc hoặc tắt chế độ chỉ xem yêu thích.</p>
        </div>
      `;
      return;
    }

    productGrid.innerHTML = products
      .map((product) => createProductCard(product, favoriteIds))
      .join("");
  }

  function renderProductDetail(productDetail, product, favoriteIds) {
    if (!productDetail) {
      return;
    }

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
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(
      product.name
    )}">
        </div>
        <div class="detail-content">
          <div class="detail-topbar">
            <span class="product-category">${escapeHtml(product.category)}</span>
            ${createFavoriteButton(product.id, favoriteIds, "favorite-btn-detail")}
          </div>
          <h2>${escapeHtml(product.name)}</h2>
          <p class="detail-price">${escapeHtml(product.price)}</p>
          <p class="detail-summary">${escapeHtml(product.shortDescription)}</p>
          <p>${escapeHtml(product.description)}</p>
          <div class="detail-specs">
            <div><strong>Xuất xứ:</strong> ${escapeHtml(product.origin)}</div>
            <div><strong>Nồng độ:</strong> ${escapeHtml(product.alcohol)}</div>
            <div><strong>Dung tích:</strong> ${escapeHtml(product.volume)}</div>
            <div><strong>Gợi ý dùng:</strong> ${escapeHtml(product.serving)}</div>
          </div>
          <a class="btn btn-brand" href="index.html#products">Quay lại sản phẩm</a>
        </div>
      </article>
    `;
  }

  function getVisibleProducts(products, state) {
    const keyword = normalizeText(state.search);
    const byCategory = getFilteredProducts(products, state.filter);
    const bySearch = keyword
      ? byCategory.filter((product) =>
          normalizeText(product.name).includes(keyword)
        )
      : byCategory;
    const byFavorites = state.favoritesOnly
      ? bySearch.filter((product) => isFavorite(state.favoriteIds, product.id))
      : bySearch;

    return sortProducts(byFavorites, state.sort);
  }

  function setActiveNav(doc) {
    if (!doc || !doc.body) {
      return;
    }

    const page = doc.body.dataset.page;
    doc.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      const isActive =
        (page === "home" && href === "index.html") ||
        (page === "about" && href === "about.html") ||
        (page === "contact" && href === "contact.html");

      link.classList.toggle("active", isActive);
    });
  }

  function bindHomePage(doc, products) {
    const filterBar = doc.querySelector("#filterBar");
    const productGrid = doc.querySelector("#productGrid");
    const searchInput = doc.querySelector("#searchInput");
    const sortSelect = doc.querySelector("#sortSelect");
    const favoritesToggle = doc.querySelector("#favoritesToggle");
    const favoritesCount = doc.querySelector("#favoritesCount");

    if (
      !filterBar ||
      !productGrid ||
      !searchInput ||
      !sortSelect ||
      !favoritesToggle
    ) {
      return;
    }

    const state = {
      filter: "Tất cả",
      search: "",
      sort: "Mặc định",
      favoritesOnly: false,
      favoriteIds: getStoredFavorites(),
    };

    function syncToolState() {
      searchInput.value = state.search;
      sortSelect.value = state.sort;
      favoritesToggle.classList.toggle("active", state.favoritesOnly);
      favoritesToggle.setAttribute(
        "aria-pressed",
        state.favoritesOnly ? "true" : "false"
      );

      if (favoritesCount) {
        favoritesCount.textContent = String(state.favoriteIds.length);
      }
    }

    function render() {
      renderFilters(filterBar, state.filter);
      renderProducts(
        productGrid,
        getVisibleProducts(products, state),
        state.favoriteIds
      );
      syncToolState();
    }

    filterBar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) {
        return;
      }

      state.filter = button.dataset.filter;
      render();
    });

    searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      render();
    });

    sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      render();
    });

    favoritesToggle.addEventListener("click", () => {
      state.favoritesOnly = !state.favoritesOnly;
      render();
    });

    productGrid.addEventListener("click", (event) => {
      const button = event.target.closest(".favorite-btn");
      if (!button) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      state.favoriteIds = toggleFavoriteId(state.favoriteIds, button.dataset.id);
      setStoredFavorites(state.favoriteIds);
      render();
    });

    render();
  }

  function hydrateProductDetail(doc, products) {
    const productDetail = doc.querySelector("#productDetail");

    if (!productDetail) {
      return;
    }

    const id = getQueryParamFromSearch(globalScope.location.search, "id");
    const product = findProductById(products, id);

    function renderDetail() {
      const favoriteIds = getStoredFavorites();
      renderProductDetail(productDetail, product, favoriteIds);
    }

    renderDetail();

    productDetail.addEventListener("click", (event) => {
      const button = event.target.closest(".favorite-btn");
      if (!button) {
        return;
      }

      const favoriteIds = toggleFavoriteId(getStoredFavorites(), button.dataset.id);
      setStoredFavorites(favoriteIds);
      renderDetail();
    });

    if (product) {
      doc.title = `${product.name} | Tinh Hoa Rượu Việt`;
    }
  }

  function bindContactForm(doc) {
    const form = doc.querySelector("#contactForm");
    const message = doc.querySelector("#formMessage");

    if (!form || !message) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new globalScope.FormData(form);
      const values = Object.fromEntries(formData.entries());
      const result = validateContactFormData(values);

      message.textContent = result.message;
      message.className = `form-message ${result.valid ? "success" : "error"}`;

      if (result.valid) {
        form.reset();
      }
    });
  }

  function bindThemeToggle(doc) {
    const toggle = doc.querySelector("#themeToggle");

    if (!toggle) {
      return;
    }

    toggle.addEventListener("click", () => {
      const currentTheme =
        doc.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const nextTheme = getNextTheme(currentTheme);

      setStoredTheme(nextTheme);
      applyTheme(nextTheme, doc);
    });
  }

  function resolveInitialTheme() {
    return getPreferredTheme(getStoredTheme(), prefersDarkMode());
  }

  function init() {
    if (typeof document === "undefined") {
      return;
    }

    const products = globalScope.PRODUCTS || [];
    applyTheme(resolveInitialTheme(), document);
    setActiveNav(document);
    bindThemeToggle(document);
    bindHomePage(document, products);
    hydrateProductDetail(document, products);
    bindContactForm(document);
  }

  const exported = {
    FILTERS,
    getFilteredProducts,
    findProductById,
    validateContactFormData,
    getPreferredTheme,
    getNextTheme,
    sortProducts,
    toggleFavoriteId,
    getQueryParamFromSearch,
  };

  globalScope.AlcoholStoreApp = exported;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  }

  if (typeof document !== "undefined") {
    applyTheme(resolveInitialTheme(), document);
    document.addEventListener("DOMContentLoaded", init);
  }
})(typeof window !== "undefined" ? window : globalThis);
