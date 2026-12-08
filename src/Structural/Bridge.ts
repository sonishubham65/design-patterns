interface SMSProvider {
  sendSMS(to: string, message: string): void;
}

interface EmailProvider {
  sendEmail(to: string, subject: string, message: string): void;
}

// Provider implementations
class TwilioSMSProvider implements SMSProvider {
  sendSMS(to: string, message: string): void {
    console.log(`Twilio SMS to ${to}: ${message}`);
  }
}

class SendGridEmailProvider implements EmailProvider {
  sendEmail(to: string, subject: string, message: string): void {
    console.log(`SendGrid email to ${to}: ${subject} - ${message}`);
  }
}

// Abstractions
class SMSNotification {
  constructor(private provider: SMSProvider) {}

  send(to: string, message: string): void {
    this.provider.sendSMS(to, message);
  }
}

class EmailNotification {
  constructor(private provider: EmailProvider) {}

  send(to: string, subject: string, message: string): void {
    this.provider.sendEmail(to, subject, message);
  }
}

// Usage
const sms = new SMSNotification(new TwilioSMSProvider());
sms.send("+911234567890", "Your OTP is 1234");

const email = new EmailNotification(new SendGridEmailProvider());
email.send("user@example.com", "Welcome", "Welcome to our platform!");