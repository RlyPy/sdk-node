import { Resource } from './base';

export class Stats extends Resource {
  /**
   * Получить обзорную статистику по кассе.
   */
  async overview(terminalId: string): Promise<any> {
    return this._get('merchant/stats/overview', { terminal_id: terminalId });
  }

  /**
   * Получить финансовую сводку.
   */
  async financeSummary(terminalId?: string): Promise<any> {
    const params: any = {};
    if (terminalId) params.terminal_id = terminalId;
    return this._get('merchant/finance/summary', params);
  }

  /**
   * Получить статистику во времени (графики).
   */
  async timeseries(metric: string, interval: string, terminalId?: string): Promise<any> {
    const params: any = { metric, interval };
    if (terminalId) params.terminal_id = terminalId;
    return this._get('merchant/stats/timeseries', params);
  }
}
