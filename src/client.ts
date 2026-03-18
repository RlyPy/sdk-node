import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { AuthenticationError, NotFoundError, ServerError, APIError } from './errors';
import { Payments } from './resources/payments';
import { Terminals } from './resources/terminals';
import { Stats } from './resources/stats';
import { Misc } from './resources/misc';

export interface RollyPayClientOptions {
  baseUrl?: string;
  timeout?: number;
}

export class RollyPayClient {
  private apiKey: string;
  private baseUrl: string;
  private timeout: number;
  private axiosInstance: AxiosInstance;

  public payments: Payments;
  public terminals: Terminals;
  public stats: Stats;
  public misc: Misc;

  constructor(apiKey: string, options?: RollyPayClientOptions) {
    this.apiKey = apiKey;
    this.baseUrl = (options?.baseUrl || 'https://rollypay.io/api/v1').replace(/\/$/, '');
    this.timeout = options?.timeout || 30000;

    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      timeout: this.timeout,
      headers: {
        'X-API-Key': this.apiKey,
        'Content-Type': 'application/json',
        'User-Agent': 'rollypay-node-sdk/0.1.2',
      },
    });

    this.payments = new Payments(this);
    this.terminals = new Terminals(this);
    this.stats = new Stats(this);
    this.misc = new Misc(this);
  }

  /**
   * Выполнить запрос к API.
   */
  async request<T = any>(method: string, path: string, config: AxiosRequestConfig = {}): Promise<T> {
    try {
      const response = await this.axiosInstance.request<T>({
        method,
        url: path,
        ...config,
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<any>;
        const message = axiosError.response?.data?.error || axiosError.message || 'Unknown error';
        const statusCode = axiosError.response?.status;

        if (statusCode === 401) {
          throw new AuthenticationError(message, statusCode);
        } else if (statusCode === 404) {
          throw new NotFoundError(message, statusCode);
        } else if (statusCode && statusCode >= 500) {
          throw new ServerError(message, statusCode);
        } else {
          throw new APIError(message, statusCode);
        }
      }
      throw error;
    }
  }

  get me() {
    return this.misc.me.bind(this.misc);
  }

  get balance() {
    return this.misc.balance.bind(this.misc);
  }

  get rate() {
    return this.misc.rate.bind(this.misc);
  }
}
