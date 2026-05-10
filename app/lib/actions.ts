"use server"
import { prisma } from "./prisma"; // Asegúrate de tener configurado el cliente de prisma
import { revalidatePath } from "next/cache";

export async function registrarVenta(formData: FormData) {
    const productoId = formData.get("productoId") as string;
    const sucursalId = formData.get("sucursalId") as string;
    const clienteId = formData.get("clienteId") as string;
    const cantidad = parseInt(formData.get("cantidad") as string);
    const precioVenta = parseFloat(formData.get("precio") as string);

    const total = cantidad * precioVenta;

    // Iniciamos una transacción en la base de datos
    await prisma.$transaction([
        // 1. Descontar stock de la sucursal específica
        prisma.inventarioSucursal.update({
            where: { sucursalId_productoId: { sucursalId, productoId } },
            data: { cantidad: { decrement: cantidad } },
        }),

        // 2. Registrar el movimiento de venta
        prisma.movimiento.create({
            data: {
                tipo: "VENTA",
                cantidad,
                monto: total,
                productoId,
                sucursalId,
                clienteId,
            },
        }),

        // 3. Aumentar el saldo (deuda) del cliente
        prisma.cliente.update({
            where: { id: clienteId },
            data: { saldo: { increment: total } },
        }),
    ]);

    revalidatePath("/dashboard"); // Actualiza los datos en la pantalla del dueño
}


export async function obtenerCierreCaja(sucursalId: string) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
  
    const resumen = await prisma.movimiento.aggregate({
      where: {
        sucursalId: sucursalId,
        tipo: "VENTA",
        fecha: {
          gte: hoy // Desde las 00:00 de hoy
        }
      },
      _sum: {
        monto: true // Suma total de dinero ingresado
      },
      _count: {
        id: true // Total de ventas realizadas
      }
    });
  
    return {
      totalDinero: resumen._sum.monto || 0,
      totalVentas: resumen._count.id
    };
  }