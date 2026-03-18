import { Resource } from './base';

export interface CreatePaymentParams {
  amount: string;
  order_id: string;
  payment_currency?: string;
  payment_method?: string;
  description?: string;
  customer_id?: string;
  redirect_url?: string;
  metadata?: Record<string, any>;
  terminal_id?: string;
}

export interface ListPaymentsParams {
  limit?: number;
  page?: number;
  account_id?: string;
  terminal_id?: string;
  order_id?: string;
  status?: string;
  date_from?: string;
  date_to?: string;
  amount_from?: number;
  amount_to?: number;
  search?: string;
}

export class Payments extends Resource {
  /**
   * Создать новый платеж.
   */
  async create(params: CreatePaymentParams): Promise<any> {
    return this._post('payments', params);
  }

  /**
   * Получить детали платежа по ID.
   */
  async get(paymentId: string): Promise<any> {
    return this._get(`payments/${paymentId}`);
  }

  /**
   * Получить список платежей с фильтрацией.
   */
  async list(params?: ListPaymentsParams): Promise<any> {
    return this._get('payments', params);
  }

  /**
   * Получить статистику платежей (внутренний метод).
   */
  async stats(params?: any): Promise<any> {
    return this._get('payments/stats', params);
  }
}
