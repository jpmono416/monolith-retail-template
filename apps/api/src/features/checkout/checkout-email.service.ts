import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, type Transporter } from 'nodemailer';
import type { AppConfig } from '@/config/configuration';
import type { MockOrderResponse } from '@monolith/types';

type SmtpConfig = {
  host?: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
};

@Injectable()
export class CheckoutEmailService {
  private readonly logger = new Logger(CheckoutEmailService.name);
  private readonly transporter: Transporter;
  private readonly fromAddress: string;
  private readonly storeAddress: string;

  constructor(private readonly config: ConfigService<AppConfig, true>) {
    this.fromAddress = this.config.get('mailFrom', { infer: true });
    this.storeAddress = this.config.get('storeOrderEmail', { infer: true });

    const smtp = this.config.get('smtp', { infer: true });
    this.transporter = this.createTransporter(smtp);
  }

  async sendOrderEmails(order: MockOrderResponse): Promise<void> {
    await this.transporter.sendMail({
      from: this.fromAddress,
      to: order.email,
      subject: `Your mock order ${order.orderId} with The Enchanted Labyrinth`,
      text: this.buildCustomerText(order),
    });
    this.logger.log(`email sent successfully type=customer orderId=${order.orderId}`);

    await this.transporter.sendMail({
      from: this.fromAddress,
      to: this.storeAddress,
      subject: `New mock order received (${order.orderId})`,
      text: this.buildStoreText(order),
    });
    this.logger.log(`email sent successfully type=store orderId=${order.orderId}`);
  }

  private createTransporter(smtp: SmtpConfig): Transporter {
    if (smtp.host) {
      return createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: smtp.user && smtp.pass ? { user: smtp.user, pass: smtp.pass } : undefined,
      });
    }

    this.logger.warn(
      'SMTP_HOST not configured; using json transport for local mock email output',
    );
    return createTransport({ jsonTransport: true });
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
