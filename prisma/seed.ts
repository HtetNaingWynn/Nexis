import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@nexis.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@nexis.com",
      password: adminPassword,
      role: "ADMIN",
      phone: "081-234-5678",
      address: "123 ถนนสุขุมวิท เขตวัฒนา กรุงเทพฯ 10110",
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "user@nexis.com" },
    update: {},
    create: {
      name: "สมชาย ใจดี",
      email: "user@nexis.com",
      password: userPassword,
      role: "USER",
      phone: "089-876-5432",
      address: "456 ถนนพระราม 9 เขตห้วยขวาง กรุงเทพฯ 10310",
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "electronics" },
      update: {},
      create: { name: "อิเล็กทรอนิกส์", slug: "electronics", image: "/images/cat-electronics.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "fashion" },
      update: {},
      create: { name: "แฟชั่น", slug: "fashion", image: "/images/cat-fashion.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "home-kitchen" },
      update: {},
      create: { name: "บ้านและครัว", slug: "home-kitchen", image: "/images/cat-home.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "beauty" },
      update: {},
      create: { name: "ความงาม", slug: "beauty", image: "/images/cat-beauty.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "sports" },
      update: {},
      create: { name: "กีฬา", slug: "sports", image: "/images/cat-sports.jpg" },
    }),
  ]);

  const products = [
    {
      name: "สมาร์ทโฟนรุ่นใหม่ล่าสุด",
      description: "สมาร์ทโฟนจอใหญ่ 6.7 นิ้ว กล้อง 108MP แบตเตอรี่ 5000mAh รองรับ 5G พร้อมระบบปฏิบัติการ Android 14",
      price: 15900,
      images: JSON.stringify(["/images/phone-1.jpg", "/images/phone-2.jpg"]),
      categorySlug: "electronics",
      stock: 50,
      rating: 4.5,
    },
    {
      name: "หูฟังไร้สาย Bluetooth 5.3",
      description: "หูฟังไร้สายตัดเสียงรบกวน ANC แบตเตอรี่ใช้งานนาน 30 ชม. กันน้ำ IPX5",
      price: 2490,
      images: JSON.stringify(["/images/earphone-1.jpg"]),
      categorySlug: "electronics",
      stock: 100,
      rating: 4.3,
    },
    {
      name: "โน๊ตบุ๊คสำหรับทำงานและเล่นเกม",
      description: "โน๊ตบุ๊คจอ 15.6 นิ้ว CPU Intel Core i7 RAM 16GB SSD 512GB GPU NVIDIA RTX 3050",
      price: 35900,
      images: JSON.stringify(["/images/laptop-1.jpg"]),
      categorySlug: "electronics",
      stock: 25,
      rating: 4.7,
    },
    {
      name: "เสื้อเชิ้ตผ้าฝ้ายเนื้อดี",
      description: "เสื้อเชิ้ตแขนยาว ผ้าฝ้าย 100% ระบายอากาศดี ใส่ทำงานหรือออกงานสบาย",
      price: 890,
      images: JSON.stringify(["/images/shirt-1.jpg"]),
      categorySlug: "fashion",
      stock: 200,
      rating: 4.1,
    },
    {
      name: "ชุดเดรสลายดอกไม้",
      description: "ชุดเดรสลายดอกไม้สวยงาม ผ้าเนื้อนุ่ม สวมใส่สบาย เหมาะสำหรับทุกโอกาส",
      price: 1290,
      images: JSON.stringify(["/images/dress-1.jpg"]),
      categorySlug: "fashion",
      stock: 80,
      rating: 4.4,
    },
    {
      name: "กระเป๋าสะพายหนังแท้",
      description: "กระเป๋าสะพายหนังแท้คุณภาพสูง ดีไซน์เรียบหรู ขนาดกะทัดรัด",
      price: 3500,
      images: JSON.stringify(["/images/bag-1.jpg"]),
      categorySlug: "fashion",
      stock: 45,
      rating: 4.6,
    },
    {
      name: "ชุดเครื่องครัวสแตนเลส 12 ชิ้น",
      description: "ชุดเครื่องครัวสแตนเลสคุณภาพดี ครบชุด 12 ชิ้น หม้อ กระทะ ตะหลิว ทัพพี",
      price: 1990,
      images: JSON.stringify(["/images/cookware-1.jpg"]),
      categorySlug: "home-kitchen",
      stock: 60,
      rating: 4.2,
    },
    {
      name: "เครื่องฟอกอากาศ HEPA",
      description: "เครื่องฟอกอากาศประสิทธิภาพสูง แผ่นกรอง HEPA กรองฝุ่น PM2.5 ได้ 99.97% ครอบคลุมพื้นที่ 30 ตร.ม.",
      price: 8900,
      images: JSON.stringify(["/images/air-purifier-1.jpg"]),
      categorySlug: "home-kitchen",
      stock: 30,
      rating: 4.5,
    },
    {
      name: "เซรั่มบำรุงผิวหน้า Vitamin C",
      description: "เซรั่ม Vitamin C เข้มข้น ช่วยให้ผิวกระจ่างใส ลดเลือนจุดด่างดำ ฟื้นฟูผิว",
      price: 590,
      images: JSON.stringify(["/images/serum-1.jpg"]),
      categorySlug: "beauty",
      stock: 150,
      rating: 4.3,
    },
    {
      name: "ลิปสติกเนื้อแมทติดทนนาน",
      description: "ลิปสติกเนื้อแมท สีสวยติดทนนาน ไม่ตกร่อง ปากไม่แห้ง",
      price: 350,
      images: JSON.stringify(["/images/lipstick-1.jpg"]),
      categorySlug: "beauty",
      stock: 300,
      rating: 4.0,
    },
    {
      name: "รองเท้าวิ่งนุ่มพิเศษ",
      description: "รองเท้าวิ่งเทคโนโลยีกันกระแทก พื้นนุ่มพิเศษ ระบายอากาศดี เหมาะสำหรับวิ่งระยะไกล",
      price: 2500,
      images: JSON.stringify(["/images/shoes-1.jpg"]),
      categorySlug: "sports",
      stock: 70,
      rating: 4.4,
    },
    {
      name: "เสื่อโยคะหนาพิเศษ",
      description: "เสื่อโยคะหนา 10 มม. กันลื่น วัสดุเป็นมิตรต่อสิ่งแวดล้อม พกพาสะดวก",
      price: 790,
      images: JSON.stringify(["/images/yoga-mat-1.jpg"]),
      categorySlug: "sports",
      stock: 120,
      rating: 4.2,
    },
    {
      name: "สายชาร์จ USB-C ด่วนพิเศษ 100W",
      description: "สายชาร์จ USB-C รองรับกำลังไฟสูงสุด 100W ชาร์จเร็ว เส้นยาว 2 เมตร",
      price: 290,
      images: JSON.stringify(["/images/usbc-cable-1.jpg"]),
      categorySlug: "electronics",
      stock: 500,
      rating: 4.6,
    },
    {
      name: "หม้อหุงข้าวไฟฟ้าดิจิตอล",
      description: "หม้อหุงข้าวไฟฟ้าดิจิตอล ความจุ 1.8 ลิตร หุงข้าวนุ่มฟู มีฟังก์ชันอุ่นร้อน",
      price: 1590,
      images: JSON.stringify(["/images/rice-cooker-1.jpg"]),
      categorySlug: "home-kitchen",
      stock: 90,
      rating: 4.3,
    },
    {
      name: "ครีมกันแดด SPF50 PA+++",
      description: "ครีมกันแดดเนื้อบางเบา SPF50 PA+++ ปกป้องผิวจากรังสี UVA/UVB ไม่ทำให้หน้ามัน",
      price: 450,
      images: JSON.stringify(["/images/sunscreen-1.jpg"]),
      categorySlug: "beauty",
      stock: 250,
      rating: 4.5,
    },
  ];

  for (const p of products) {
    const category = categories.find((c) => c.slug === p.categorySlug);
    if (!category) continue;

    await prisma.product.upsert({
      where: { id: p.name },
      update: {},
      create: {
        name: p.name,
        description: p.description,
        price: p.price,
        images: p.images,
        categoryId: category.id,
        stock: p.stock,
        rating: p.rating,
      },
    });
  }

  console.log("Seed data created successfully!");
  console.log("Admin: admin@nexis.com / admin123");
  console.log("User: user@nexis.com / user123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
