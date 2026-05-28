import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppConfig } from '@/config/configuration';
import type { MockOrderResponse } from '@monolith/types';

@Injectable()
export class CheckoutEmailService {
  private readonly logger = new Logger(CheckoutEmailService.name);
  private readonly resendApiKey: string;
  private readonly fromAddress: string;
  private readonly storeAddress: string;

  constructor(private readonly config: ConfigService<AppConfig, true>) {
    this.fromAddress = this.config.get('mailFrom', { infer: true });
    this.storeAddress = this.config.get('storeOrderEmail', { infer: true });
    this.resendApiKey = this.config.get('resendApiKey', { infer: true });
  }

  async sendOrderEmails(order: MockOrderResponse): Promise<void> {
    await this.sendWithResend({
      from: this.fromAddress,
      to: order.email,
      subject: `Your mock order ${order.orderId} with The Enchanted Labyrinth`,
      text: this.buildCustomerText(order),
    });
    this.logger.log(`email sent successfully type=customer orderId=${order.orderId}`);

    await this.sendWithResend({
      from: this.fromAddress,
      to: this.storeAddress,
      subject: `New mock order received (${order.orderId})`,
      text: this.buildStoreText(order),
    });
    this.logger.log(`email sent successfully type=store orderId=${order.orderId}`);
  }

  private async sendWithResend(payload: {
    from: string;
    to: string;
    subject: string;
    text: string;
  }): Promise<void> {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Resend API request failed with status ${response.status}`);
    }
  }

  private buildCustomerText(order: MockOrderResponse): string {
    const lines = order.items
      .map((item) => `- ${item.name} x${item.quantity} (£${(item.lineTotalPence / 100).toFixed(2)})`)
      .join('\n');

    return [
      'Thanks for your mock checkout at The Enchanted Labyrinth.',
      '',
      `Order reference: ${order.orderId}`,
      lines,
      '',
      `Total: ${order.totalLabel}`,
      '',
      'This is a demo checkout confirmation; payment is not processed in this flow.',
    ].join('\n');
  }

  private buildStoreText(order: MockOrderResponse): string {
    const lines = order.items
      .map((item) => `- ${item.name} (${item.productId}) x${item.quantity}`)
      .join('\n');

    return [
      'A new mock order was created.',
      '',
      `Order reference: ${order.orderId}`,
      `Customer email: ${order.email}`,
      lines,
      '',
      `Total pence: ${order.totalPence}`,
    ].join('\n');
  }
}
