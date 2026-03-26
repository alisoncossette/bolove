const API_BASE = process.env.BOLO_API_URL || 'https://api-bolo.claritrace.com';
const API_KEY = process.env.BOLO_API_KEY || '';

async function request<T>(
  endpoint: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  const { method = 'GET', body } = options;
  const res = await fetch(`${API_BASE}/api${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Bolo API error (${res.status}): ${err}`);
  }
  return res.json();
}

export function registerWidget(widget: {
  slug: string;
  name: string;
  scopes: string[];
}) {
  return request('/widgets/register', { method: 'POST', body: widget });
}

export function relaySend(payload: {
  widgetSlug: string;
  targetHandle: string;
  message: string;
  metadata?: Record<string, unknown>;
}) {
  return request('/relay/send', { method: 'POST', body: payload });
}

export function relayInbox(params?: { widgetSlug?: string }) {
  const qs = params?.widgetSlug ? `?widgetSlug=${params.widgetSlug}` : '';
  return request(`/relay/inbox${qs}`);
}

export function relayReply(payload: {
  relayId: string;
  message: string;
  metadata?: Record<string, unknown>;
}) {
  return request('/relay/reply', { method: 'POST', body: payload });
}

export function relayResponses(params?: { widgetSlug?: string }) {
  const qs = params?.widgetSlug ? `?widgetSlug=${params.widgetSlug}` : '';
  return request(`/relay/responses${qs}`);
}

export function checkAccess(targetHandle: string) {
  return request<{ granted: boolean }>(`/access/check?target=${targetHandle}`);
}
