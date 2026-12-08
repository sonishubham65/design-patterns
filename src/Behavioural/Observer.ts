// Observer interface
interface Observer {
  update(video: string): void;
}

// Subject
class YouTubeChannel {
  private subscribers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.subscribers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.subscribers = this.subscribers.filter(
      (subscriber) => subscriber !== observer,
    );
  }

  uploadVideo(video: string): void {
    console.log(`New video uploaded: ${video}`);

    this.notifySubscribers(video);
  }

  private notifySubscribers(video: string): void {
    for (const subscriber of this.subscribers) {
      subscriber.update(video);
    }
  }
}

// Concrete observers
class User implements Observer {
  private name: string;
  constructor(name: string) {
    this.name = name;
  }

  update(video: string): void {
    console.log(`${this.name} received notification: ${video}`);
  }
}

// Usage
const channel = new YouTubeChannel();

const user1 = new User("Shubham");
const user2 = new User("Rahul");
const user3 = new User("Amit");

channel.subscribe(user1);
channel.subscribe(user2);
channel.subscribe(user3);

channel.uploadVideo("Design Patterns Explained");

// Unsubscribe
channel.unsubscribe(user2);

channel.uploadVideo("Microservices Architecture");

// One More

interface Observer {
  update(orderId: string): void;
}

class InventoryService implements Observer {
  update(orderId: string): void {
    console.log(`Updating inventory for ${orderId}`);
  }
}

class NotificationService implements Observer {
  update(orderId: string): void {
    console.log(`Sending confirmation for ${orderId}`);
  }
}

class AnalyticsService implements Observer {
  update(orderId: string): void {
    console.log(`Recording analytics for ${orderId}`);
  }
}

class OrderService {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  placeOrder(orderId: string): void {
    console.log(`Order placed: ${orderId}`);

    for (const observer of this.observers) {
      observer.update(orderId);
    }
  }
}

// Usage
const orderService = new OrderService();

orderService.subscribe(new InventoryService());
orderService.subscribe(new NotificationService());
orderService.subscribe(new AnalyticsService());

orderService.placeOrder("ORDER-101");
