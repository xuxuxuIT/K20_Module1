export const products = [
  {
    id: 1,
    name: "Áo thun basic",
    price: 199000,
    thumbnail:
      "https://images.pexels.com/photos/5995816/pexels-photo-5995816.jpeg",
    description: "Áo thun cotton mềm mại, dễ phối đồ.",
  },
  {
    id: 2,
    name: "Quần jean slim",
    price: 399000,
    thumbnail:
      "https://images.pexels.com/photos/17265364/pexels-photo-17265364.jpeg",
    description: "Quần jean co giãn, form ôm vừa vặn.",
  },
  {
    id: 3,
    name: "Giày sneaker",
    price: 599000,
    thumbnail:
      "https://images.pexels.com/photos/34003822/pexels-photo-34003822.jpeg",
    description: "Giày sneaker nhẹ, đi êm cả ngày.",
  },
  {
    id: 4,
    name: "Balo laptop",
    price: 349000,
    thumbnail:
      "https://images.pexels.com/photos/4063545/pexels-photo-4063545.jpeg",
    description: "Balo chống nước, ngăn laptop 15 inch.",
  },
  {
    id: 5,
    name: "Mũ tai beo",
    price: 129000,
    thumbnail:
      "https://images.pexels.com/photos/37226288/pexels-photo-37226288.jpeg",
    description: "Mũ vải thoáng khí, nhiều màu.",
  },
  {
    id: 6,
    name: "Đồng hồ nam",
    price: 899000,
    thumbnail:
      "https://images.pexels.com/photos/25025057/pexels-photo-25025057.jpeg",
    description: "Đồng hồ dây da, mặt kính chống xước.",
  },
  {
    id: 7,
    name: "Kính râm",
    price: 249000,
    thumbnail:
      "https://images.pexels.com/photos/5712373/pexels-photo-5712373.jpeg",
    description: "Kính râm chống tia UV.",
  },
  {
    id: 8,
    name: "Áo khoác gió",
    price: 459000,
    thumbnail:
      "https://images.pexels.com/photos/7879998/pexels-photo-7879998.jpeg",
    description: "Áo khoác gió nhẹ, chống nước nhẹ.",
  },
  {
    id: 9,
    name: "Túi tote",
    price: 159000,
    thumbnail:
      "https://images.pexels.com/photos/7129196/pexels-photo-7129196.jpeg ",
    description: "Túi vải tote đựng được nhiều đồ.",
  },
];

export function formatPrice(number) {
  return number.toLocaleString("vi-VN") + "đ";
}
