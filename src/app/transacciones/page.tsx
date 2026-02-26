"use client"

import { useEffect, useState } from "react";
import { transactionService, ITransaction } from "@/services/transactionService";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import TransactionForm from "@/components/TransactionForm";

// TODO: Cuando agregues Auth, cambiaremos esto por el ID Real del usuario logueado en sesión.
const TEMP_USER_ID = "123e4567-e89b-12d3-a456-426614174000";

export default function TransaccionesPage() {
    const [transactions, setTransactions] = useState<ITransaction[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTransactions = async () => {
        try {
            setLoading(true);
            const userTransactions = await transactionService.getTransactions(TEMP_USER_ID);
            setTransactions(userTransactions);
        } catch (error) {
            console.error("TransaccionesPage: Error", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Transacciones</h1>
                <p className="text-gray-500 mt-2 text-lg">Registra y revisa todo tu historial de movimientos.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                {/* Lado Izquierdo: Formulario */}
                <div className="lg:col-span-1 sticky top-8">
                    <TransactionForm onSuccess={fetchTransactions} userId={TEMP_USER_ID} />
                </div>

                {/* Lado Derecho: Tabla Completa */}
                <div className="lg:col-span-2">
                    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900">Historial Completo</h2>
                            {/* Filtros a futuro */}
                            <button className="text-gray-400 hover:text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-500">
                                <thead className="bg-gray-50 text-xs text-gray-700 uppercase">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 font-medium">Detalle</th>
                                        <th scope="col" className="px-6 py-4 font-medium">Fecha</th>
                                        <th scope="col" className="px-6 py-4 font-medium text-right">Monto</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {loading ? (
                                        <tr><td colSpan={3} className="px-6 py-8 text-center text-blue-600">Cargando...</td></tr>
                                    ) : transactions.length === 0 ? (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-12 text-center text-gray-500">
                                                <div className="text-4xl mb-3">👻</div>
                                                Aún no tienes movimientos registrados.<br /> ¡Usa el formulario de la izquierda!
                                            </td>
                                        </tr>
                                    ) : (
                                        transactions.map((tx) => (
                                            <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center gap-4">
                                                        {tx.category ? (
                                                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-sm" style={{ backgroundColor: `${tx.category.color}20` }}>
                                                                {tx.category.icon}
                                                            </div>
                                                        ) : (
                                                            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 text-xl">🏷️</div>
                                                        )}
                                                        <div>
                                                            <div className="font-semibold text-gray-900 text-base">
                                                                {tx.category?.name || 'Sin Categoría'}
                                                            </div>
                                                            <div className="text-gray-500 text-xs mt-0.5 max-w-[150px] truncate">
                                                                {tx.description || 'Sin descripción'}
                                                                {tx.isFixedMonthly && <span className="ml-2 bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded uppercase font-bold text-[10px]">Fijo</span>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-gray-400 capitalize">
                                                    {format(new Date(tx.date), "dd MMM, yyyy", { locale: es })}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-base">
                                                    <span className={tx.type === 'INCOME' ? 'text-green-600' : tx.type === 'EXPENSE' ? 'text-gray-900' : 'text-blue-600'}>
                                                        {tx.type === 'INCOME' ? '+' : tx.type === 'EXPENSE' ? '-' : ''}${Number(tx.amount).toLocaleString('es-AR')}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}
