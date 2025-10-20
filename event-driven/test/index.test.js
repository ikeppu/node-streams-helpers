import { expect, describe, test, jest } from "@jest/globals";
import PaymentSubject from "./../src/subjects/PaymentSubject.js";
import Payment from "./../src/events/Payment.js";
import Shipment from "./../src/observers/Shipment.js";
import Marketing from "./../src/observers/Marketing.js";

describe("Event-driven streams", () => {
  test("#PaymentSubject notify observers", () => {
    const subject = new PaymentSubject();
    const observer = {
      update: jest.fn(),
    };
    const data = "Hello world";

    const expected = data;

    subject.subscribe(observer);
    subject.notify(data);

    expect(observer.update).toBeCalledWith(expected);
  });

  test("#PaymentSubject unsubscribe observers", () => {
    const subject = new PaymentSubject();
    const observer = {
      update: jest.fn(),
    };
    const data = "Hello world";

    const expected = data;

    subject.subscribe(observer);
    subject.unsubscribe(observer);
    subject.notify(data);

    expect(observer.update).not.toHaveBeenCalled();
  });

  test("#Payment should notify subject after a credit card transaction", () => {
    const subject = new PaymentSubject();
    const payment = new Payment(subject);

    const paymentSubjectNotifierSpy = jest.spyOn(subject, subject.notify.name);

    const data = { id: 1, description: "Payment for Order #1" };
    payment.creditCardPayment(data);

    expect(paymentSubjectNotifierSpy).toBeCalledWith(data);
  });

  test("#All should notify subscribers after a creadit card payment", () => {
    const subject = new PaymentSubject();
    const payment = new Payment(subject);
    const shipment = new Shipment();
    const marketing = new Marketing();

    const shipmentUpdateSpy = jest.spyOn(shipment, shipment.update.name);
    const marketingUpdateSpy = jest.spyOn(marketing, marketing.update.name);

    subject.subscribe(shipment);
    subject.subscribe(marketing);

    const data = { id: 1, description: "Payment for Order #1" };
    payment.creditCardPayment(data);

    expect(shipmentUpdateSpy).toBeCalledWith(data);
    expect(marketingUpdateSpy).toBeCalledWith(data);
  });
});
