class NepPayments {
  constructor(config) {
    this.esewaConfig = config?.esewa;
    this.useMock = process.env.USE_MOCK_PAYMENT === "true";

    this.esewa = {
      createPayment: this.createPayment.bind(this),
      verifyPayment: this.verifyPayment.bind(this),
    };
  }

  async createPayment({ amount, transaction_uuid, product_code }) {

    // 🔹 MOCK PAYMENT
    if (this.useMock) {
      return {
        payment_url: `http://localhost:5000/api/payment/success?transaction_uuid=${transaction_uuid}`,
      };
    }

    // 🔹 REAL eSewa (later)
    // return {
    //   payment_url: `https://uat.esewa.com.np/epay/main?amt=${amount}&pid=${transaction_uuid}&scd=${product_code}`,
    // };
  }

  async verifyPayment({ transaction_uuid, amount }) {

    // 🔹 MOCK verification
    if (this.useMock) {
      return true;
    }


  }
}

module.exports = { NepPayments };
