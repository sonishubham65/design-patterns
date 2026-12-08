class InventoryService {
  checkStock(productId: string): boolean {
    console.log(`Checking Stock for ${productId}`);
    return true;
  }
}

class PaymentService {
  processPayment(orderId: string, amount: number): boolean {
    console.log(`processing payment for ${orderId} & amount = ${amount}`);
    return true;
  }
}

class ShippingService {
  createShipment(orderId: string) {
    console.log(`Creating shipping for order ${orderId}`);
  }
}

class NotificationService {
  sendConfirmation(orderId: string) {
    console.log(`Sending notification for order: ${orderId}`);
  }
}

class OrderFacade {
  private inventory: InventoryService;
  private payment: PaymentService;
  private shipping: ShippingService;
  private notification: NotificationService;

  constructor() {
    this.inventory = new InventoryService();
    this.payment = new PaymentService();
    this.shipping = new ShippingService();
    this.notification = new NotificationService();
  }
  placeOrder(orderId: string, amount: number, email: string): boolean {
    // Step 1: Check inventory
    const productId = "ABC";
    if (!this.inventory.checkStock(productId)) {
      return false;
    }

    // Step 2: Process payment
    if (!this.payment.processPayment(orderId, amount)) {
      return false;
    }

    // Step 3: Arrange shipping
    this.shipping.createShipment(orderId);

    // Step 4: Send confirmation
    this.notification.sendConfirmation(email);

    return true;
  }
}

const order = new OrderFacade();
order.placeOrder("PRODUCT-101", 1500, "user@example.com");
