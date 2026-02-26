"use client"

import { useEffect, useState } from "react";
import { transactionService, ITransaction } from "@/services/transactionService";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function Home() {
  const [transactions, setTransactions] = useState<ITransaction[]>([]);
  const [loading, setLoading] = useState(true);

  // TODO: Cuando agregues Auth, cambiaremos esto por el ID Real del usuario logueado en sesión.
  const TEMP_USER_ID = "123e4567-e89b-12d3-a456-426614174000"; 

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const userTransactions = await transactionService.getTransactions(TEMP_USER_ID);
        setTransactions(userTransactions);
      } catch (error) {
        console.error("Home: Error al obtener transacciones", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Helpers de cálculos
  const totalIncomes = transactions.filter(t => t.type === 'INCOME').reduce((acc, t) => acc + Number(t.amount), 0);
  const totalExpenses = transactions.filter(t => t.type === 'EXPENSE').reduce((acc, t) => acc + Number(t.amount), 0);
  const totalFixedExpenses = transactions.filter(t => t.type === 'EXPENSE' && t.isFixedMonthly).reduce((acc, t) => acc + Number(t.amount), 0);
  const totalSavings = transactions.filter(t => t.type === 'SAVING').reduce((acc, t) => acc + Number(t.amount), 0);
  
  const dineroDisponible = totalIncomes - totalExpenses - totalSavings;
  const progresoAhorrosPct = Math.min((totalSavings / 800000) * 100, 100);

  if (loading) {
     return <div className="flex justify-center items-center min-h-[50vh]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">¡Hola, Matías! 👋</h1>
          <p className="text-gray-500 mt-2 text-lg">Aquí está el resumen financiero de tu mes.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium shadow-sm transition-all flex items-center justify-center gap-2">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
           Nuevo Registro
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Gastos Fijos */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-gray-500 font-medium">Total Gastos Fijos</span>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold text-gray-900">${totalFixedExpenses.toLocaleString('es-AR')}</h3>
            <p className="text-sm text-red-600 font-medium mt-1">Obligatorio este mes</p>
          </div>
        </div>

        {/* Card 2: Disponible */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-gray-500 font-medium">Dinero Disponible</span>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold text-gray-900">${dineroDisponible.toLocaleString('es-AR')}</h3>
            <p className="text-sm text-green-600 font-medium mt-1">Libre para gastar o ahorrar</p>
          </div>
        </div>

        {/* Card 3: Progreso de Ahorro */}
        <div className="bg-indigo-600 rounded-2xl p-6 shadow-sm flex flex-col justify-between text-white hover:bg-indigo-700 transition-colors relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <span className="text-indigo-100 font-medium">Progreso de Ahorro</span>
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
            </div>
          </div>
          <div className="mt-4 relative z-10">
            <div className="flex items-end gap-2">
              <h3 className="text-3xl font-bold">${totalSavings.toLocaleString('es-AR')}</h3>
              <p className="text-indigo-200 mb-1 text-sm">/ $800,000</p>
            </div>
            <div className="w-full bg-indigo-900/50 rounded-full h-2 mt-3">
              <div className="bg-white h-2 rounded-full transition-all duration-1000" style={{ width: `${Math.max(progresoAhorrosPct, 2)}%` }}></div>
            </div>
          </div>
        </div>

      </div>

      {/* Latest Transactions Table */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Últimas Transacciones</h2>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-800">Ver todas &rarr;</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs text-gray-700 uppercase">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">Categoría</th>
                <th scope="col" className="px-6 py-4 font-medium">Descripción</th>
                <th scope="col" className="px-6 py-4 font-medium">Fecha</th>
                <th scope="col" className="px-6 py-4 font-medium text-right">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.length === 0 ? (
                <tr>
                   <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No hay transacciones registradas aún. Empieza creando una arriba.</td>
                </tr>
              ) : (
                transactions.slice(0, 5).map((tx) => (
                    <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                            {tx.category ? (
                                <>
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm" style={{ backgroundColor: `${tx.category.color}20` }}>
                                        {tx.category.icon}
                                    </div>
                                    <span className="font-medium text-gray-900">{tx.category.name}</span>
                                </>
                            ) : (
                                <div className="flex items-center gap-3">
                                   <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100">🏷️</div>
                                   <span className="font-medium text-gray-900">Sin Categoría</span>
                                </div>
                            )}
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        {tx.description || '-'}
                        {tx.isFixedMonthly && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                Fijo
                            </span>
                        )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400 capitalize">
                        {format(new Date(tx.date), "dd MMM, yyyy", { locale: es })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-semibold">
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
  );
}
