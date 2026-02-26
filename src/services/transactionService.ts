import api from './api';

// --- Interfaces (Tipado de TS) ---

export interface ICategory {
    id: string;
    name: string;
    type: 'INCOME' | 'EXPENSE' | 'SAVING';
    color?: string;
    icon?: string;
}

export interface ITransaction {
    id: string;
    userId: string;
    categoryId: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE' | 'SAVING';
    date: string; // El backend devuelve un ISO string
    description?: string;
    goalId?: string;
    isFixedMonthly: boolean;
    category?: ICategory; // Relación poblada por el backend (include Sequelize)
}

export interface ICreateTransactionDTO {
    userId: string;
    categoryId: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE' | 'SAVING';
    date?: string;
    description?: string;
    goalId?: string;
    isFixedMonthly?: boolean;
}

export interface IApiResponse<T> {
    ok: boolean;
    message?: string;
    data: T;
}

// --- Servicio ---

export const transactionService = {

    /**
     * Obtiene el listado de transacciones de un usuario con sus categorías adjuntas.
     * @param userId UUID del usuario
     */
    getTransactions: async (userId: string): Promise<ITransaction[]> => {
        try {
            const response = await api.get<IApiResponse<ITransaction[]>>(`/transacciones/${userId}`);
            return response.data.data;
        } catch (error) {
            console.error('[transactionService.getTransactions] Error:', error);
            throw error; // Lanza el error para que React Query o el Componente lo maneje
        }
    },

    /**
     * Registra una nueva transacción en el sistema.
     * @param data Objeto con los datos obligatorios según ICreateTransactionDTO
     */
    createTransaction: async (data: ICreateTransactionDTO): Promise<ITransaction> => {
        try {
            const response = await api.post<IApiResponse<ITransaction>>('/transacciones', data);
            return response.data.data;
        } catch (error) {
            console.error('[transactionService.createTransaction] Error:', error);
            throw error;
        }
    }
};
