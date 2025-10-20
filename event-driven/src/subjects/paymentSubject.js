export default class PaymentSubject {
  #observers = new Set();

  subscribe(observer) {
    this.#observers.add(observer);
  }

  unsubscribe(observer) {
    this.#observers.delete(observer);
  }

  notify(data) {
    for (const observer of this.#observers) {
      observer.update(data);
    }
  }
}
