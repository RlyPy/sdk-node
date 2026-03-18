import { RollyPayClient } from '../client';

export class Resource {
  protected client: RollyPayClient;

  constructor(client: RollyPayClient) {
    this.client = client;
  }

  protected async _get<T = any>(path: string, params?: any): Promise<T> {
    return this.client.request('GET', path, { params });
  }

  protected async _post<T = any>(path: string, data?: any): Promise<T> {
    return this.client.request('POST', path, { data });
  }

  protected async _put<T = any>(path: string, data?: any): Promise<T> {
    return this.client.request('PUT', path, { data });
  }

  protected async _delete<T = any>(path: string): Promise<T> {
    return this.client.request('DELETE', path);
  }
}
