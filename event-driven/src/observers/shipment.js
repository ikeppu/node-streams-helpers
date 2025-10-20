export default class Shipment {
  update({ id, description }) {
    console.log(`Shipment updated for order ${id}: ${description}`);
  }
}
