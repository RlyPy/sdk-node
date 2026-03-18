import { Resource } from './base';

export class Misc extends Resource {
  /**
   * Получить информацию о текущем пользователе/ключе.
   */
  async me(): Promise<any> {
    return this._get('me');
  }

  /**
   * Получить баланс кассы.
   */
  async balance(terminalId: string): Promise<any> {
    return this._get('balance', { terminal_id: terminalId });
  }

  /**
   * Получить текущий курс обмена.
   */
  async rate(terminalId?: string): Promise<any> {
    const params: any = {};
    if (terminalId) params.terminal_id = terminalId;
    return this._get('rate', params);
  }
}
