import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ApiError,
  fetchConfig,
  fetchOrders,
  fetchProducts,
  fetchSession,
  persistOrders,
  placeOrder,
  submitReview,
} from "@/api/ksg-client";
import type { CreateOrderInput, KSGOrder } from "@/shared/ksg";

const API = "http://localhost:8000/api";

function mockJson(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(mockJson(body, status));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ksg-client", () => {
  it("memuat produk dari endpoint backend", async () => {
    const fetchMock = mockFetch([{ id: 1, name: "Spinning Box Premium" }]);

    const products = await fetchProducts();

    expect(fetchMock).toHaveBeenCalledWith(`${API}/products`, expect.objectContaining({}));
    expect(products).toHaveLength(1);
  });

  it("memuat konfigurasi dari endpoint backend", async () => {
    const fetchMock = mockFetch({
      moments: ["Anniversary"],
      couriers: [{ id: "jne", name: "JNE REG", est: "2–3 hari", price: 18000 }],
      statuses: ["Menunggu Bayar"],
      defaultPhotos: ["/foto.jpg"],
      promoExpiry: "30 November 2026",
      studio: {
        city: "Jakarta",
        workshop: "Jakarta, Indonesia",
        whatsapp: "08978149658",
        hours: "08.00 - 17.00 WIB",
      },
      defaultOrderId: "KSG-0143",
      defaultShipping: {
        name: "",
        phone: "",
        street: "",
        benchmark: "",
        province: "",
        city: "",
        district: "",
        subdistrict: "",
        postalCode: "",
        courierNote: "",
      },
      cardPrice: 10000,
      paymentMethods: ["QRIS"],
      productionSpeeds: [{ id: "normal", label: "Normal 5–8 hari", cost: 0 }],
      grafirOptions: [{ id: "tanpa", label: "Tanpa Grafir / Polos", cost: 0 }],
    });

    const config = await fetchConfig();

    expect(fetchMock.mock.calls[0]?.[0]).toBe(`${API}/config`);
    expect(config.couriers[0]?.id).toBe("jne");
  });

  it("mengirim pesanan baru lewat POST /orders", async () => {
    const fetchMock = mockFetch({ id: "KSG-0199" }, 201);

    await placeOrder({ name: "Tester" } as Parameters<typeof placeOrder>[0]);

    expect(fetchMock).toHaveBeenCalledWith(
      `${API}/orders`,
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("mengembalikan null saat sesi kosong", async () => {
    mockFetch(null);

    await expect(fetchSession()).resolves.toBeNull();
  });

  it("melempar error saat response gagal", async () => {
    mockFetch({ message: "Gagal" }, 500);

    await expect(fetchOrders()).rejects.toThrow("Gagal");
  });

  it("menjalankan alur pesan, bayar, lalu ulasan", async () => {
    const order = {
      id: "KSG-0199",
      name: "Tester",
      phone: "0812",
      address: "Jl. Tes",
      product: "Spinning Box Premium",
      moment: "Wisuda",
      customText: "Tes",
      card: true,
      price: 279000,
      ongkir: 18000,
      total: 297000,
      courier: "JNE REG",
      status: "Menunggu Bayar",
      date: "1 Dec 2026",
      photoUrl: "/foto.jpg",
      logs: [],
    } as unknown as KSGOrder;

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(mockJson(order, 201))
      .mockResolvedValueOnce(mockJson([{ ...order, status: "Lunas" }]))
      .mockResolvedValueOnce(
        mockJson(
          {
            review: { id: "REV-1", orderId: order.id },
            reviews: [{ id: "REV-1" }],
            orders: [{ ...order, status: "Lunas", hasReviewed: true }],
          },
          201,
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    const created = await placeOrder({ name: "Tester" } as CreateOrderInput);
    const paid = await persistOrders([{ ...created, status: "Lunas" }]);
    const reviewed = await submitReview({
      orderId: created.id,
      userName: "Tester",
      productName: "Spinning Box Premium",
      rating: 5,
      comment: "Mantap",
    });

    expect(created.id).toBe(order.id);
    expect(paid[0]?.status).toBe("Lunas");
    expect(reviewed.orders[0]?.hasReviewed).toBe(true);
    expect(fetchMock.mock.calls.map((call) => call[0])).toEqual([
      `${API}/orders`,
      `${API}/orders`,
      `${API}/reviews`,
    ]);
  });

  it("menyertakan error validasi 422 per field", async () => {
    mockFetch({ message: "The given data was invalid.", errors: { name: ["Wajib diisi."] } }, 422);

    const error = await placeOrder({} as CreateOrderInput).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(422);
    expect((error as ApiError).errors["name"]).toEqual(["Wajib diisi."]);
  });
});
