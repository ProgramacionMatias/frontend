"use client"

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ICategory } from '@/services/transactionService';
import { categoryService, ICreateCategoryDTO } from '@/services/categoryService';
import { toast } from 'sonner';

const categorySchema = z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    type: z.enum(['INCOME', 'EXPENSE', 'SAVING']),
    color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Debe ser un Hexadecimal válido').optional().or(z.literal('')),
    icon: z.string().optional()
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface Props {
    onSuccess: () => void;
    initialData?: ICategory | null; // Cambiado para soportar edición
    onCancel?: () => void;
}

export default function CategoryForm({ onSuccess, initialData, onCancel }: Props) {
    const [loading, setLoading] = useState(false);
    const [animatePulse, setAnimatePulse] = useState(false);
    const isEditing = !!initialData;

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors }
    } = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            type: 'EXPENSE',
            color: '#3B82F6',
            icon: '📁'
        }
    });

    // Sincronizar formulario cuando cambia initialData (y disparar animación)
    useEffect(() => {
        if (initialData) {
            reset({
                name: initialData.name,
                type: initialData.type,
                color: initialData.color || '#3B82F6',
                icon: initialData.icon || '📁'
            });
            // Disparar animación leve
            setAnimatePulse(true);
            setTimeout(() => setAnimatePulse(false), 500);
        } else {
            reset({
                type: 'EXPENSE',
                color: '#3B82F6',
                icon: '📁',
                name: ''
            });
        }
    }, [initialData, reset]);

    const selectedType = watch('type');

    const onSubmit = async (data: CategoryFormValues) => {
        try {
            setLoading(true);
            const payload: ICreateCategoryDTO = {
                name: data.name,
                type: data.type,
                color: data.color || undefined,
                icon: data.icon || undefined
            };

            if (isEditing && initialData) {
                await categoryService.updateCategory(initialData.id, payload);
            } else {
                await categoryService.createCategory(payload);
            }

            reset();
            onSuccess();
            toast.success(isEditing ? 'Categoría actualizada con éxito' : 'Categoría creada con éxito');
            if (onCancel) onCancel(); // Salir del modo edición
        } catch (error) {
            console.error('Error enviando formulario:', error);
            toast.error('Hubo un error al guardar la categoría. Asegúrate de que el Backend se haya reiniciado.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 ${animatePulse ? 'ring-4 ring-blue-100 transform scale-[1.02]' : ''}`}>
            <div className="flex justify-between items-center mb-6">
                <h2 className={`text-xl font-bold transition-colors duration-300 ${isEditing ? 'text-blue-600' : 'text-gray-900'}`}>
                    {isEditing ? '✏️ Editar Categoría' : 'Nueva Categoría'}
                </h2>
                {isEditing && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="text-gray-400 hover:text-gray-600 text-sm font-medium transition-colors"
                    >
                        ✖ Cancelar
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Clasificación</label>
                    <div className="flex gap-3">
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedType === 'EXPENSE' ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="EXPENSE" className="hidden" {...register('type')} />
                            Gastos
                        </label>
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedType === 'INCOME' ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="INCOME" className="hidden" {...register('type')} />
                            Ingresos
                        </label>
                        <label className={`flex-1 text-center py-2 px-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedType === 'SAVING' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                            <input type="radio" value="SAVING" className="hidden" {...register('type')} />
                            Ahorros
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <input
                            type="text"
                            placeholder="Ej. Supermercado, Salario..."
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border transition-all"
                            {...register('name')}
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                    </div>

                    {/* Icon */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Icono (Emoji)</label>
                        <input
                            type="text"
                            placeholder="🛒"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 border text-center text-xl transition-all"
                            {...register('icon')}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color de Etiqueta</label>
                    <div className="flex items-center gap-4">
                        <input
                            type="color"
                            className="h-10 w-14 rounded cursor-pointer border-0 p-0 transition-transform hover:scale-105"
                            {...register('color')}
                        />
                        <span className="text-sm text-gray-500 font-mono bg-gray-50 px-2 py-1 rounded border">{watch('color')}</span>
                    </div>
                    {errors.color && <p className="mt-1 text-sm text-red-600">{errors.color.message}</p>}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all hover:-translate-y-0.5"
                >
                    {loading ? 'Guardando...' : (isEditing ? 'Guardar Cambios' : 'Crear Categoría')}
                </button>

            </form>
        </div>
    );
}
