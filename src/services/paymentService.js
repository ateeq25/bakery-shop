
export function processPayment(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order || !order.total || order.total <= 0) {
        reject(new Error("Invalid payment amount."));
        return;
      }

      resolve({
        status: "success",
        reference: `SC-${Date.now()}`,
      });
    }, 1500);
  });
}
