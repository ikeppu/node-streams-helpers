export default class Marketing {
  update({ id, description }) {
    /*
    It is important to remember that the function [update] 
    is responsible of handling his error/exceptions

    our subject will not have any await there 
    */
    console.log(`Email sent to the customer: ${description}`);
  }
}
