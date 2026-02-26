import api from './api';
import { ICategory, IApiResponse } from './transactionService'; // Reusing the interface for now

export interface ICreateCategoryDTO {
    name: string;
    type: 'INCOME' | 'EXPENSE' | 'SAVING';
    color?: string;
    icon?: string;
}

export const categoryService = {
    /**
     * Obtiene todas las categorías disponibles
     */
    getCategories: async (): Promise<ICategory[]> => {
        try {
            const response = await api.get<IApiResponse<ICategory[]>>('/categorias');
            return response.data.data;
        } catch (error) {
            console.error('[categoryService.getCategories] Error:', error);
            throw error;
        }
    },

    /**
     * Crea una nueva categoría
     */
    createCategory: async (data: ICreateCategoryDTO): Promise<ICategory> => {
        try {
            const response = await api.post<IApiResponse<ICategory>>('/categorias', data);
            return response.data.data;
        } catch (error) {
            console.error('[categoryService.createCategory] Error:', error);
            throw error;
        }
    },

    /**
     * Actualiza una categoría existente
     */
    updateCategory: async (id: string, data: ICreateCategoryDTO): Promise<ICategory> => {
        try {
            const response = await api.put<IApiResponse<ICategory>>(`/categorias/${id}`, data);
            return response.data.data;
        } catch (error) {
            console.error('[categoryService.updateCategory] Error:', error);
            throw error;
        }
    }
};
