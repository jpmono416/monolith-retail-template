import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import type {
  CreateMockOrderRequest,
  MockOrderItemSummary,
  MockOrderResponse,
} from '@monolith/types';
import { CheckoutEmailService } from './checkout-email.service';
import { mockProductsById } from './mock-products';

@Injectable()
export class CheckoutService {
  private readonly logger = new Logger(CheckoutService.name);

  constructor(private readonly checkoutEmailService: CheckoutEmailService) {}

  async createMockOrder(payload: CreateMockOrderRequest): Promise<MockOrderResponse> {
    this.logger.log('checkout request received');

    const items = payload.items.map((item): MockOrderItemSummary => {
      const product = mockProductsById.get(item.productId);
      if (!product) {
        throw new BadRequestException(`Unknown productId: ${item.productId}`);
      }

      return {
        productId: product.id,
        name: product.name,
        quantity: item.quantity,
        unitPricePence: product.pricePence,
        lineTotalPence: product.pricePence * item.quantity,
      };
    });

    const totalPence = items.reduce((sum, item) => sum + item.lineTotalPence, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const order: MockOrderResponse = {
      orderId: `MOCK-${Date.now()}`,
      email: payload.email,
      items,
      itemCount,
      totalPence,
      totalLabel: this.formatGbp(totalPence),
    };

    try {
      await this.checkoutEmailService.sendOrderEmails(order);
      return order;
    } catch (error) {
      this.logger.error('email delivery failure', error);
      throw new InternalServerErrorException(
        'Unable to send checkout emails for this mock order',
      );
    }
  }

  private formatGbp(pence: number): string {
    return `£${(pence / 100).toFixed(2)}`;
  }
}
