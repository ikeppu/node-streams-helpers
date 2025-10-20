export default class PaymentEvent {
  constructor(subject) {
    this.subject = subject;
  }

  creditCardPayment({ id, description }) {
    this.subject.notify({
      id,
      description,
    });
  }
}
