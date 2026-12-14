export const products = [
  {
    id: 1,
    name: "Điện thoại Nova X1",
    price: 12990000,
    category: "Điện thoại",
    thumbnail: "https://picsum.photos/seed/s1/400/300",
    description: "Màn hình AMOLED 6.7 inch, camera 50MP.",
  },
  {
    id: 2,
    name: "Điện thoại Star S5",
    price: 9990000,
    category: "Điện thoại",
    thumbnail: "https://picsum.photos/seed/s2/400/300",
    description: "Pin 5000mAh, sạc nhanh 67W.",
  },
  {
    id: 3,
    name: "Điện thoại Lite A3",
    price: 4990000,
    category: "Điện thoại",
    thumbnail: "https://picsum.photos/seed/s3/400/300",
    description: "Giá rẻ, đủ dùng cho học tập.",
  },
  {
    id: 4,
    name: "Laptop Pro 14",
    price: 25990000,
    category: "Laptop",
    thumbnail: "https://picsum.photos/seed/s4/400/300",
    description: "Chip mạnh, RAM 16GB, SSD 512GB.",
  },
  {
    id: 5,
    name: "Laptop Air 13",
    price: 18990000,
    category: "Laptop",
    thumbnail: "https://picsum.photos/seed/s5/400/300",
    description: "Mỏng nhẹ 1.2kg, pin cả ngày.",
  },
  {
    id: 6,
    name: "Laptop Gaming G15",
    price: 29990000,
    category: "Laptop",
    thumbnail: "https://picsum.photos/seed/s6/400/300",
    description: "Card đồ họa rời, màn hình 144Hz.",
  },
  {
    id: 7,
    name: "Tai nghe Bluetooth",
    price: 790000,
    category: "Phụ kiện",
    thumbnail: "https://picsum.photos/seed/s7/400/300",
    description: "Chống ồn, pin 30 giờ.",
  },
  {
    id: 8,
    name: "Chuột không dây",
    price: 350000,
    category: "Phụ kiện",
    thumbnail: "https://picsum.photos/seed/s8/400/300",
    description: "Yên tĩnh, kết nối ổn định 2.4GHz.",
  },
  {
    id: 9,
    name: "Bàn phím cơ",
    price: 1290000,
    category: "Phụ kiện",
    thumbnail: "https://picsum.photos/seed/s9/400/300",
    description: "Switch đỏ, đèn nền RGB.",
  },
];

export function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}
