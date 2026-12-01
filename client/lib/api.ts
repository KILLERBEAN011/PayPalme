const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const body =
      typeof payload === "object" && payload !== null
        ? (payload as { error?: unknown })
        : null;
    const message =
      body && typeof body.error === "string"
        ? body.error
        : `Request failed (${response.status})`;
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export type AccountUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: "USER" | "ADMIN";
  onHold: boolean;
  holdMessage: string | null;
  wallet: {
    balance: number;
    currency: string;
  } | null;
};

export type ProfileImageResponse = {
  profileImage: string | null;
};
