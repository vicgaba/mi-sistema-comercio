import { prisma } from "@/app/lib/prisma";

export default async function CatalogoPublico({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const query = searchParams.q || "";

    // Buscamos productos que coincidan con el nombre o SKU
    const productos = await prisma.producto.findMany({
        where: {
            OR: [
                { nombre: { contains: query } },
                { sku: { contains: query } },
            ],
        },
        include: {
            inventarios: {
                include: { sucursal: true }
            }
        }
    });

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-blue-900">Nuestro Catálogo</h1>
                <p className="text-gray-600">Consulta precios y stock en tiempo real</p>
            </header>

            {/* Buscador Simple */}
            <form className="mb-6">
                <input
                    name="q"
                    type="text"
                    placeholder="Buscar producto (ej: Galletitas)..."
                    className="w-full p-4 rounded-2xl border-none shadow-lg focus:ring-2 focus:ring-blue-500"
                    defaultValue={query}
                />
            </form>

            {/* Grilla de Productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {productos.map((p) => (
                    <div key={p.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg text-gray-800">{p.nombre}</h3>
                                <p className="text-sm text-gray-400">SKU: {p.sku}</p>
                            </div>
                            <span className="text-2xl font-black text-green-600">${p.precioVenta}</span>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-50">
                            <p className="text-xs font-semibold text-gray-500 uppercase">Disponibilidad:</p>
                            {p.inventarios.map((inv) => (
                                <div key={inv.id} className="flex justify-between text-sm mt-1">
                                    <span>{inv.sucursal.nombre}</span>
                                    <span className={inv.cantidad > 0 ? "text-blue-600 font-medium" : "text-red-400"}>
                                        {inv.cantidad > 0 ? `${inv.cantidad} unidades` : "Agotado"}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}