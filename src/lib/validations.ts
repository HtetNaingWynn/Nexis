import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านอย่างน้อย 6 ตัวอักษร"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "ชื่ออย่างน้อย 2 ตัวอักษร"),
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านอย่างน้อย 6 ตัวอักษร"),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const productSchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อสินค้า"),
  description: z.string().optional(),
  price: z.coerce.number().positive("ราคาต้องมากกว่า 0"),
  images: z.string().optional(),
  categoryId: z.string().min(1, "กรุณาเลือกหมวดหมู่"),
  stock: z.coerce.number().int().nonnegative("จำนวนต้องไม่ติดลบ"),
  rating: z.coerce.number().min(0).max(5).optional(),
});

export const categorySchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อหมวดหมู่"),
  slug: z.string().min(1, "กรุณากรอก slug"),
  image: z.string().optional(),
});

export const checkoutSchema = z.object({
  address: z.string().min(5, "กรุณากรอกที่อยู่"),
  phone: z.string().min(9, "กรุณากรอกเบอร์โทรศัพท์"),
  note: z.string().optional(),
});

export const updateOrderSchema = z.object({
  status: z.enum(["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"]),
});
