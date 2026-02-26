"use client"

import { useEffect, useState } from "react";
import { categoryService } from "@/services/categoryService";
import { ICategory } from "@/services/transactionService";
import CategoryForm from "@/components/CategoryForm";

export default function CategoriasPage() {
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingCategory, setEditingCategory] = useState<ICategory | null>(null);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const data = await categoryService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error("CategoriasPage: Error", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Mis Categorías</h1>
                <p className="text-gray-500 mt-2 text-lg">Personaliza cómo etiquetas tus transacciones.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                {/* Lado Izquierdo: Formulario */}
                <div className="md:col-span-1 sticky top-8">
                    <CategoryForm
                        onSuccess={fetchCategories}
                        initialData={editingCategory}
                        onCancel={() => setEditingCategory(null)}
                    />
                </div>

                {/* Lado Derecho: Listado de Categorías */}
                <div className="md:col-span-1 space-y-4">
                    {loading ? (
                        <div className="text-blue-600 text-center py-8">Cargando categorías...</div>
                    ) : categories.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">No tienes categorías personalizadas aún.</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {categories.map((cat) => (
                                <div key={cat.id} className="group relative bg-white border text-center border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center gap-3">

                                    {/* Botón Editar sutil al hacer hover */}
                                    <button
                                        onClick={() => setEditingCategory(cat)}
                                        className="absolute top-2 right-2 p-2 text-gray-400 hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100"
                                        title="Editar"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                    </button>

                                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm" style={{ backgroundColor: `${cat.color}20` }}>
                                        {cat.icon || '🏷️'}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{cat.name}</h3>
                                        <p className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block ${cat.type === 'INCOME' ? 'bg-green-100 text-green-700' :
                                            cat.type === 'EXPENSE' ? 'bg-red-100 text-red-700' :
                                                'bg-indigo-100 text-indigo-700'
                                            }`}>
                                            {cat.type === 'INCOME' ? 'INGRESO' : cat.type === 'EXPENSE' ? 'GASTO' : 'AHORRO'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>

        </div>
    );
}
