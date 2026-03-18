import { Resource } from './base';

export interface UpdateTerminalParams {
  callback_url?: string;
  success_redirect_url?: string;
  fail_redirect_url?: string;
  redirect_url?: string;
  show_platform_branding?: boolean;
  fee_payer?: 'client' | 'merchant';
}

export class Terminals extends Resource {
  /**
   * Получить список всех касс аккаунта.
   */
  async list(): Promise<any[]> {
    return this._get('terminals');
  }

  /**
   * Получить информацию о конкретной кассе по ID.
   */
  async get(terminalId: string): Promise<any> {
    return this._get(`terminals/${terminalId}`);
  }

  /**
   * Обновить настройки кассы.
   */
  async update(terminalId: string, data: UpdateTerminalParams): Promise<any> {
    return this._put(`terminals/${terminalId}`, data);
  }

  /**
   * Сгенерировать новый API ключ для кассы.
   */
  async rotateApiKey(terminalId: string): Promise<any> {
    return this._post(`terminals/${terminalId}/rotate-api-key`);
  }

  /**
   * Получить список провайдеров, включенных для кассы.
   */
  async getProviders(terminalId: string): Promise<any[]> {
    return this._get(`terminals/${terminalId}/providers`);
  }
}
