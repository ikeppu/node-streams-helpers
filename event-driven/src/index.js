import PaymentEvent from "./events/payment.js";
import PaymentSubject from "./subjects/paymentSubject.js";
import Marketing from "./observers/marketing.js";
import Shipment from "./observers/shipment.js";

const paymentSubject = new PaymentSubject();
const paymentEvent = new PaymentEvent(paymentSubject);

// Example usage

// Create observers
const marketing = new Marketing();
const shipment = new Shipment();

// Subscribe observers to the subject
paymentSubject.subscribe(marketing);
paymentSubject.subscribe(shipment);

paymentEvent.creditCardPayment({ id: 1, description: "Order #1" });

paymentSubject.unsubscribe(marketing);

paymentEvent.creditCardPayment({ id: 1, description: "Order #1" });
