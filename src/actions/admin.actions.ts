"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { productSchema, categorySchema, updateOrderSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProductAction(formData: FormData) {
  await requireAdmin();

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: formData.get("price") as string,
    images: formData.get("images") as string,
    categoryId: formData.get("categoryId") as string,
    stock: formData.get("stock") as string,
    rating: formData.get("rating") as string,
  };

  const parsed = productSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  await prisma.product.create({
    data: {
      name: parsed.data.name,
      description: parsed.data.description || "",
      price: parsed.data.price,
      images: parsed.data.images || "[]",
      categoryId: parsed.data.categoryId,
      stock: parsed.data.stock,
      rating: parsed.data.rating || 0,
    },
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: formData.get("price") as string,
    images: formData.get("images") as string,
    categoryId: formData.get("categoryId") as string,
    stock: formData.get("stock") as string,
    rating: formData.get("rating") as string,
  };

  const parsed = productSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  await prisma.product.update({
    where: { id },
    data: {
      name: parsed.data.name,
      description: parsed.data.description || "",
      price: parsed.data.price,
      images: parsed.data.images || "[]",
      categoryId: parsed.data.categoryId,
      stock: parsed.data.stock,
      rating: parsed.data.rating || 0,
    },
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
}

export async function createCategoryAction(formData: FormData) {
  await requireAdmin();

  const data = {
    name: formData.get("name") as string,
    slug: formData.get("slug") as string,
    image: formData.get("image") as string,
  };

  const parsed = categorySchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  await prisma.category.create({
    data: { name: parsed.data.name, slug: parsed.data.slug, image: parsed.data.image || "" },
  });

  revalidatePath("/admin/categories");
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
}

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id") as string;
  const status = formData.get("status") as string;

  const parsed = updateOrderSchema.safeParse({ status });
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  await prisma.order.update({ where: { id }, data: { status: parsed.data.status } });
  revalidatePath("/admin/orders");
}
