abstract class PaymentGateway {
  abstract process(amount: number): string;
}

// Modern payment provider
class StripePayment extends PaymentGateway {
  override process(amount: number): string {
    return `Processing $${amount} with Stripe`;
  }
}

// Legacy payment provider
// We cannot modify this class
class LegacyPayment {
  pay(amountInCents: number): string {
    return `Processing ${amountInCents} cents with Legacy Payment`;
  }
}

// Adapter
class LegacyPaymentAdapter extends PaymentGateway {
  constructor(private readonly gateway: LegacyPayment) {
    super();
  }

  override process(amount: number): string {
    const amountInCents = Math.round(amount * 100);

    return this.gateway.pay(amountInCents);
  }
}

// Client
class Checkout {
  constructor(private readonly gateway: PaymentGateway) {}

  pay(amount: number): string {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Payment amount must be greater than zero");
    }

    return this.gateway.process(amount);
  }
}

// ==================== Usage ====================

// Stripe
const stripeCheckout = new Checkout(new StripePayment());

console.log(stripeCheckout.pay(1000));

// Legacy provider through Adapter
const legacyGateway = new LegacyPayment();

const legacyAdapter = new LegacyPaymentAdapter(legacyGateway);

const legacyCheckout = new Checkout(legacyAdapter);

console.log(legacyCheckout.pay(1000));
