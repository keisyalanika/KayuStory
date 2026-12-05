import "server-only";

import { orderRepository } from "@/server/repositories/order-repository";
import type { TrackedOrder } from "@/types/order";

export class OrderService {
  async track(code: string): Promise<TrackedOrder | null> {
    return orderRepository.findByCode(code.trim().toUpperCase());
  }
}

export const orderService = new OrderService();
