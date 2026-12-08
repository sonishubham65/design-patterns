type EmailData = {
  message: string;
  subject: string;
  email: string;
};

type SMSData = {
  message: string;
  phone: string;
};

type PushData = {
  message: string;
  token: string;
};

// --------------------
// Notification Services
// --------------------

interface EmailService {
  send(data: EmailData): string;
}

interface SMSService {
  send(data: SMSData): string;
}

interface PushService {
  send(data: PushData): string;
}

class EmailNotificationService implements EmailService {
  send(data: EmailData): string {
    console.log(`Sending email to ${data.email}`);
    console.log(`Subject: ${data.subject}`);
    console.log(data.message);

    return "email-notification-id";
  }
}

class SMSNotificationService implements SMSService {
  send(data: SMSData): string {
    console.log(`Sending SMS to ${data.phone}`);
    console.log(data.message);

    return "sms-notification-id";
  }
}

class PushNotificationService implements PushService {
  send(data: PushData): string {
    console.log(`Sending push notification to ${data.token}`);
    console.log(data.message);

    return "push-notification-id";
  }
}

// --------------------
// Notification Sender
// --------------------

interface INotification<T> {
  notify(data: T): string;
}

class EmailSender implements INotification<EmailData> {
  constructor(private emailService: EmailService) {}

  notify(data: EmailData): string {
    return this.emailService.send(data);
  }
}

class SMSSender implements INotification<SMSData> {
  constructor(private smsService: SMSService) {}

  notify(data: SMSData): string {
    return this.smsService.send(data);
  }
}

class PushSender implements INotification<PushData> {
  constructor(private pushService: PushService) {}

  notify(data: PushData): string {
    return this.pushService.send(data);
  }
}

// --------------------
// Notification Factory
// --------------------

type NotificationType = "email" | "sms" | "push";
type NotificationSenderType =
  | INotification<EmailData>
  | INotification<SMSData>
  | INotification<PushData>;

class NotificationFactory {
  static create(type: "email"): INotification<EmailData>;
  static create(type: "sms"): INotification<SMSData>;
  static create(type: "push"): INotification<PushData>;

  static create(type: NotificationType): NotificationSenderType {
    switch (type) {
      case "email":
        return new EmailSender(new EmailNotificationService());

      case "sms":
        return new SMSSender(new SMSNotificationService());

      case "push":
        return new PushSender(new PushNotificationService());

      default:
        throw new Error(`Unsupported notification type: ${type}`);
    }
  }
}

// --------------------
// Usage
// --------------------

const emailSender = NotificationFactory.create("email");

emailSender.notify({
  message: "Your account has been created",
  subject: "Welcome",
  email: "user@example.com",
});

const smsSender = NotificationFactory.create("sms");

smsSender.notify({
  message: "Your OTP is 123456",
  phone: "+911234567890",
});

const pushSender = NotificationFactory.create("push");

pushSender.notify({
  message: "You have a new message",
  token: "device-token",
});
