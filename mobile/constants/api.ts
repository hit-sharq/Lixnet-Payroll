const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "";

export async function apiFetch(path: string, options?: RequestInit): Promise<any> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });

  // Always try to parse JSON, even on error responses
  let data: any;
  try {
    data = await res.json();
  } catch {
    data = { success: false, error: `HTTP ${res.status}: ${res.statusText}` };
  }

  // Throw on HTTP errors so callers' try/catch also works
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `Request failed with status ${res.status}`);
  }

  return data;
}
