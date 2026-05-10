import { registrarVenta } from "../lib/actions";

export default async function PaginaVentas() {
    // En un caso real, aquí traerías los datos de la DB para los selects
    return (
        <div className="p-4 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-6">Nueva Venta 🛒</h1>

            <form action={registrarVenta} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Producto (SKU o Nombre)</label>
                    <select name="productoId" className="w-full p-3 border rounded-lg bg-white">
                        {/* Aquí mapearías tus productos */}
                        <option value="id-ejemplo">Alfajor Triple</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Cantidad</label>
                        <input name="cantidad" type="number" defaultValue="1" className="w-full p-3 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Precio Unit.</label>
                        <input name="precio" type="number" step="0.01" className="w-full p-3 border rounded-lg" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium">Cliente (Cuenta Corriente)</label>
                    <select name="clienteId" className="w-full p-3 border rounded-lg bg-white">
                        <option value="id-cliente">Consumidor Final</option>
                        <option value="id-cliente-2">Juan Pérez (Deudor)</option>
                    </select>
                </div>

                <input type="hidden" name="sucursalId" value="id-de-tu-sucursal" />

                <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition">
                    Confirmar Venta y Actualizar Saldo
                </button>
            </form>
        </div>
    );
}