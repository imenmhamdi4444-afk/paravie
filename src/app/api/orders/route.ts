import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { apiServerError, parseBody } from "@/lib/api-response";
import { createOrderSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = parseBody(createOrderSchema, body);
    if ("error" in parsed) return parsed.error;

    const data = parsed.data;
    const user = await getUserSession();

    const order = await prisma.order.create({
      data: {
        userId: user?.id ?? null,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        address: data.address,
        city: data.city,
        notes: data.notes ?? null,
        subtotal: data.subtotal,
        deliveryFee: data.deliveryFee,
        total: data.total,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: { include: { product: true } },
      },
    });

    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          phone: data.phone,
          address: data.address,
          city: data.city,
          firstName: data.firstName,
          lastName: data.lastName,
        },
      });
    }

    return NextResponse.json({ id: order.id });
  } catch {
    return apiServerError();
  }
}
