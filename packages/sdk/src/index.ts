export interface ThirdPartyRequestOptions extends RequestInit {
  token?: string;
}

export async function callThirdParty<T>(url: string, options: ThirdPartyRequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }
  headers.set('Content-Type', 'application/json');

  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    throw new Error(`Third party request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}
