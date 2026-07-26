export function getBackendUrl(): string | null {
  const value = process.env.KY_AI_BACKEND_URL?.trim();
  return value || null;
}

export async function postToBackend<TResponse>(
  path: string,
  body: unknown
): Promise<TResponse | null> {
  const baseUrl = getBackendUrl();
  if (!baseUrl) {
    return null;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Backend request failed with status ${response.status}`);
  }

  return (await response.json()) as TResponse;
}

export async function postFormToBackend<TResponse>(
  path: string,
  body: FormData
): Promise<TResponse | null> {
  const baseUrl = getBackendUrl();
  if (!baseUrl) {
    return null;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    body,
  });

  if (!response.ok) {
    throw new Error(`Backend request failed with status ${response.status}`);
  }

  return (await response.json()) as TResponse;
}
