(function (globalScope) {
  const PRODUCTS = [
    {
      id: "vang-do-bordeaux",
      name: "Vang Đỏ Bordeaux Reserve",
      category: "Rượu vang",
      price: "890.000đ",
      image: "images/ruouvang/ruouvang1.jpg",
      shortDescription: "Vị vang đỏ cân bằng với hương trái đỏ và hậu vị mềm.",
      description:
        "Chai vang đỏ phong cách cổ điển, phù hợp cho tiệc tối, bữa ăn có thịt đỏ và những dịp tiếp khách sang trọng.",
      origin: "Pháp",
      alcohol: "13.5%",
      volume: "750ml",
      serving: "Dùng ngon hơn khi ướp mát 16-18 độ C",
    },
    {
      id: "vang-trang-chardonnay",
      name: "Vang Trắng Chardonnay",
      category: "Rượu vang",
      price: "720.000đ",
      image: "images/ruouvang/ruouvang2.jpg",
      shortDescription: "Vị tươi mát, thơm trái cây vàng và hoa trắng.",
      description:
        "Dòng vang trắng dễ uống, thanh lịch, phù hợp với hải sản, salad và những bữa tối nhẹ nhàng.",
      origin: "Úc",
      alcohol: "12.5%",
      volume: "750ml",
      serving: "Dùng lạnh 8-10 độ C",
    },
    {
      id: "vang-hong-rose",
      name: "Vang Hồng Rosé Premium",
      category: "Rượu vang",
      price: "650.000đ",
      image: "images/ruouvang/ruouvang1.jpg",
      shortDescription: "Màu sắc thanh lịch, hương dâu và cam quýt nhẹ.",
      description:
        "Lựa chọn hiện đại cho tiệc nhẹ, buổi hẹn cuối tuần hoặc dùng làm quà tặng tinh tế.",
      origin: "Ý",
      alcohol: "12%",
      volume: "750ml",
      serving: "Dùng lạnh 8-12 độ C",
    },
    {
      id: "whisky-single-malt",
      name: "Whisky Single Malt 12",
      category: "Rượu mạnh",
      price: "1.450.000đ",
      image: "images/ruoumanh/ruoumanh-1.jpg",
      shortDescription: "Hương gỗ sồi, khói nhẹ và vị sâu bền.",
      description:
        "Dòng whisky đậm đà dành cho người yêu phong cách trưởng thành, phù hợp nhâm nhi chậm và cảm nhận chiều sâu.",
      origin: "Scotland",
      alcohol: "40%",
      volume: "700ml",
      serving: "Dùng với đá hoặc neat",
    },
    {
      id: "vodka-platinum",
      name: "Vodka Platinum",
      category: "Rượu mạnh",
      price: "980.000đ",
      image: "images/ruoumanh/ruoumanh-2.jpg",
      shortDescription: "Vị sạch, mịn và dễ pha chế cocktail.",
      description:
        "Lựa chọn linh hoạt cho các bữa tiệc sôi động, dễ kết hợp với nhiều phong cách cocktail hiện đại.",
      origin: "Nga",
      alcohol: "40%",
      volume: "700ml",
      serving: "Ngon hơn khi dùng rất lạnh",
    },
    {
      id: "rum-gold",
      name: "Rum Gold Caribbean",
      category: "Rượu mạnh",
      price: "1.120.000đ",
      image: "images/ruoumanh/ruoumanh-1.jpg",
      shortDescription: "Mùi caramel, vani và gia vị ấm.",
      description:
        "Phong cách rum ngọt hậu, phù hợp nhâm nhi riêng hoặc pha những ly cocktail mang cảm hứng nhiệt đới.",
      origin: "Caribbean",
      alcohol: "38%",
      volume: "750ml",
      serving: "Dùng với đá hoặc cocktail",
    },
    {
      id: "bia-lager-premium",
      name: "Bia Lager Premium",
      category: "Bia",
      price: "45.000đ",
      image: "images/bia/bia-1.jpg",
      shortDescription: "Vị nhẹ, mát lạnh và dễ uống mỗi ngày.",
      description:
        "Dòng lager cổ điển với hậu vị sạch và cân bằng, rất phù hợp cho những buổi gặp mặt thân mật.",
      origin: "Đức",
      alcohol: "5%",
      volume: "330ml",
      serving: "Dùng lạnh 4-6 độ C",
    },
    {
      id: "bia-ipa-craft",
      name: "Bia IPA Craft",
      category: "Bia",
      price: "69.000đ",
      image: "images/bia/bia-2.jpg",
      shortDescription: "Mùi hoa bia nổi bật, vị đắng nhẹ và thơm sâu.",
      description:
        "Bia craft dành cho người thích hương vị mạnh mẽ, cá tính và muốn khám phá chiều sâu của hoa bia.",
      origin: "Mỹ",
      alcohol: "6.8%",
      volume: "330ml",
      serving: "Dùng lạnh 6-8 độ C",
    },
    {
      id: "bia-stout-black",
      name: "Bia Stout Black",
      category: "Bia",
      price: "72.000đ",
      image: "images/bia/bia-1.jpg",
      shortDescription: "Mùi cà phê rang và sô cô la đen rất rõ.",
      description:
        "Dòng stout đậm vị, lý tưởng cho người thích chất bia dày dặn và cảm giác tròn đầy nơi hậu vị.",
      origin: "Ireland",
      alcohol: "6%",
      volume: "330ml",
      serving: "Dùng mát 8-10 độ C",
    },
  ];

  globalScope.PRODUCTS = PRODUCTS;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { PRODUCTS };
  }
})(typeof window !== "undefined" ? window : globalThis);
