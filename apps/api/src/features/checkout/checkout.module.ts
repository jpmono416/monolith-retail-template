import { Module } from '@nestjs/common';
import { CheckoutController } from './checkout.controller';
import { CheckoutEmailService } from './checkout-email.service';
import { CheckoutService } from './checkout.service';

@Module({
  controllers: [CheckoutController],
  providers: [CheckoutService, CheckoutEmailService],
})
export class CheckoutModule {}
