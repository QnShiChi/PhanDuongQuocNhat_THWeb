const test = require("node:test");
const assert = require("node:assert/strict");

const { PRODUCTS } = require("../assets/js/products.js");
const {
  getFilteredProducts,
  findProductById,
  validateContactFormData,
  getPreferredTheme,
  getNextTheme,
  sortProducts,
  toggleFavoriteId,
} = require("../assets/js/app.js");

test("getFilteredProducts returns all products for Tất cả", () => {
  const items = getFilteredProducts(PRODUCTS, "Tất cả");

  assert.equal(items.length, PRODUCTS.length);
});

test("getFilteredProducts returns only Rượu vang items", () => {
  const items = getFilteredProducts(PRODUCTS, "Rượu vang");

  assert.ok(items.length > 0);
  assert.ok(items.every((item) => item.category === "Rượu vang"));
});

test("findProductById returns the matching product", () => {
  const product = findProductById(PRODUCTS, "vang-do-bordeaux");

  assert.equal(product.name, "Vang Đỏ Bordeaux Reserve");
});

test("findProductById returns undefined for an invalid id", () => {
  const product = findProductById(PRODUCTS, "khong-ton-tai");

  assert.equal(product, undefined);
});

test("validateContactFormData returns an error when fields are blank", () => {
  const result = validateContactFormData({
    name: "",
    email: "  ",
    subject: "Hỏi giá",
    message: "",
  });

  assert.deepEqual(result, {
    valid: false,
    message: "Vui lòng điền đầy đủ thông tin trước khi gửi.",
  });
});

test("validateContactFormData returns success when all fields are present", () => {
  const result = validateContactFormData({
    name: "Nguyễn Văn A",
    email: "a@example.com",
    subject: "Tư vấn",
    message: "Tôi muốn được tư vấn thêm.",
  });

  assert.deepEqual(result, {
    valid: true,
    message: "Thông tin của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ sớm.",
  });
});

test("getPreferredTheme returns saved theme when available", () => {
  const result = getPreferredTheme("dark", false);

  assert.equal(result, "dark");
});

test("getPreferredTheme falls back to system dark preference", () => {
  const result = getPreferredTheme(null, true);

  assert.equal(result, "dark");
});

test("getPreferredTheme falls back to light when no saved theme and system is light", () => {
  const result = getPreferredTheme(null, false);

  assert.equal(result, "light");
});

test("getNextTheme toggles from light to dark", () => {
  const result = getNextTheme("light");

  assert.equal(result, "dark");
});

test("sortProducts sorts by ascending price", () => {
  const items = sortProducts(PRODUCTS, "Giá tăng dần");

  assert.equal(items[0].price, "45.000đ");
});

test("sortProducts sorts by descending price", () => {
  const items = sortProducts(PRODUCTS, "Giá giảm dần");

  assert.equal(items[0].price, "1.450.000đ");
});

test("sortProducts sorts by name a-z", () => {
  const items = sortProducts(PRODUCTS, "Tên A-Z");

  assert.equal(items[0].name, "Bia IPA Craft");
});

test("toggleFavoriteId removes an existing favorite", () => {
  const result = toggleFavoriteId(["a", "b"], "a");

  assert.deepEqual(result, ["b"]);
});

test("toggleFavoriteId adds a new favorite", () => {
  const result = toggleFavoriteId(["a"], "b");

  assert.deepEqual(result, ["a", "b"]);
});
