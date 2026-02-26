"use client"

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { transactionService, ICreateTransactionDTO } from '@/services/transactionService';
import { categoryService } from '@/services/categoryService';
import { ICategory } from '@/services/transactionService';
import { toast } from 'sonner';

const transactionSchema = z.object({
    categoryId: z.string().min(1, 'Selecciona una categoría'),
    amount: z.number().positive('El monto debe ser mayor a 0'),
    type: z.enum(['INCOME', 'EXPENSE', 'SAVING']),
    date: z.string().min(1, 'La fecha es obligatoria'),
    description: z.string().optional(),
    isFixedMonthly: z.boolean()
});

type TransactionFormValues = z.infer<typeof transactionSchema>;

interface Props {
    onSuccess: () => void;
    userId: string;
}

export default function TransactionForm({ onSuccess, userId }: Props) {
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors }
    } = useForm<TransactionFormValues>({
        resolver: zodResolver(transactionSchema),
        defaultValues: {
            type: 'EXPENSE',
            amount: 0,
            date: new Date().toISOString().split('T')[0],
            isFixedMonthly: false
        }
    });

    const selectedType = watch('type');

    useEffect(() => {
        categoryService.getCategories().then(setCategories).catch(console.error);
    }, []);

    const onSubmit = (data: TransactionFormValues) => {
        const executeSubmit = async () => {
            try {
                setLoading(true);
                const payload: ICreateTransactionDTO = {
                    ...data,
                    userId,
                    date: new Date(data.date).toISOString()
                };

                await transactionService.createTransaction(payload);
                reset();
                onSuccess();
                toast.success('Transacción guardada exitosamente');
            } catch (error) {
                console.error('Error enviando formulario:', error);
                toast.error('Hubo un error al guardar la transacción');
            } finally {
                setLoading(false);
            }
        };
        executeSubmit();
    };

    // Filtrar categorías según el tipo seleccionado (Ingreso, Gasto, Ahorro)
    const filteredCategories = categories.filter(c => c.type === selectedType);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Nueva Transacción</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* Type Selector (Radio Buttons like) */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Movimiento</label>
                    <div className="flex gap-3">
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-colors ${selectedType === 'EXPENSE' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="EXPENSE" className="hidden" {...register('type')} />
                            Gastos
                        </label>
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-colors ${selectedType === 'INCOME' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="INCOME" className="hidden" {...register('type')} />
                            Ingresos
                        </label>
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-colors ${selectedType === 'SAVING' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="SAVING" className="hidden" {...register('type')} />
                            Ahorros
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Amount */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Monto ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border"
                            {...register('amount', { valueAsNumber: true })}
                        />
                        {errors.amount && <p className="mt-1 text-sm text-red-600">{errors.amount.message}</p>}
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                        <input
                            type="date"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border"
                            {...register('date')}
                        />
                        {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                        <select
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border bg-white"
                            {...register('categoryId')}
                        >
                            <option value="">Seleccione una...</option>
                            {filteredCategories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                            ))}
                        </select>
                        {errors.categoryId && <p className="mt-1 text-sm text-red-600">{errors.categoryId.message}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción (Opcional)</label>
                        <input
                            type="text"
                            placeholder="Ej. Compra semanal"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border"
                            {...register('description')}
                        />
                    </div>
                </div>

                {/* Fixed Monthly Switch */}
                {selectedType === 'EXPENSE' && (
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="isFixed"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            {...register('isFixedMonthly')}
                        />
                        <label htmlFor="isFixed" className="text-sm text-gray-700">
                            Marcar como Gasto Fijo Mensual
                        </label>
                    </div>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                >
                    {loading ? 'Guardando...' : 'Guardar Transacción'}
                </button>

            </form>
        </div>
    );
}
