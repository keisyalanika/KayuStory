import type {
  AddReviewInput,
  CreateOrderInput,
  KSGConfig,
  KSGOrder,
  KSGProduct,
  KSGReview,
  UserSession,
} from "@/shared/ksg";

const API_BASE_URL = (import.meta.env["VITE_API_BASE_URL"] ?? "http://localhost:8000/api").replace(
  /\/$/,
  "",
);

export class ApiError extends Error {
  status: number;
  errors: Record<string, string[]>;

  constructor(message: string, status: number, errors: Record<string, string[]> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

function extractErrors(body: unknown): Record<string, string[]> {
  if (!body || typeof body !== "object" || !("errors" in body)) {
    return {};
  }

  const raw = (body as { errors?: unknown }).errors;
  if (!raw || typeof raw !== "object") {
    return {};
  }

  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.map(String) : [String(value)],
    ]),
  );
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    const message =
      body && typeof body === "object" && "message" in body
        ? String((body as { message?: unknown }).message)
        : `REST API ${init?.method ?? "GET"} ${path} gagal (status ${response.status})`;

    throw new ApiError(message, response.status, extractErrors(body));
  }

  if (response.status === 204) {
    return null as T;
  }

  return (await response.json()) as T;
}

export const fetchConfig = (): Promise<KSGConfig> => request<KSGConfig>("/config");

export const fetchOrders = (): Promise<KSGOrder[]> => request<KSGOrder[]>("/orders");

export const fetchProducts = (): Promise<KSGProduct[]> => request<KSGProduct[]>("/products");

export const persistOrders = (orders: KSGOrder[]): Promise<KSGOrder[]> =>
  request<KSGOrder[]>("/orders", {
    method: "PUT",
    body: JSON.stringify({ orders }),
  });

export const placeOrder = (input: CreateOrderInput): Promise<KSGOrder> =>
  request<KSGOrder>("/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const resetAllData = (): Promise<{ orders: KSGOrder[]; reviews: KSGReview[] }> =>
  request<{ orders: KSGOrder[]; reviews: KSGReview[] }>("/orders/reset", {
    method: "POST",
  });

export const fetchReviews = (): Promise<KSGReview[]> => request<KSGReview[]>("/reviews");

export const submitReview = (
  input: AddReviewInput,
): Promise<{ review: KSGReview; reviews: KSGReview[]; orders: KSGOrder[] }> =>
  request<{ review: KSGReview; reviews: KSGReview[]; orders: KSGOrder[] }>("/reviews", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const fetchSession = (): Promise<UserSession | null> =>
  request<UserSession | null>("/auth/session");

export const persistSession = (user: UserSession): Promise<UserSession> =>
  request<UserSession>("/auth/login", {
    method: "POST",
    body: JSON.stringify(user),
  });

export const clearAuthSession = (): Promise<null> =>
  request<null>("/auth/logout", { method: "POST" });
