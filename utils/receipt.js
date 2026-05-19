export const generateReceipt = (order) => {
  const date = new Date(order.timestamp);
  const dateStr = date.toLocaleString();
  
  let receipt = `
═══════════════════════════════════════
           CAFEPRO - RECEIPT
═══════════════════════════════════════
Date & Time: ${dateStr}
Order ID: ${order.id}
───────────────────────────────────────
ITEMS:
`;

  let subtotal = 0;
  order.items.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    receipt += `\n${item.name}
  Qty: ${item.quantity} x Rs.${item.price.toFixed(2)} = Rs.${itemTotal.toFixed(2)}`;
  });

  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  receipt += `
───────────────────────────────────────
Subtotal:            Rs.${subtotal.toFixed(2)}
Tax (5%):            Rs.${tax.toFixed(2)}
───────────────────────────────────────
TOTAL:               Rs.${total.toFixed(2)}
═══════════════════════════════════════
        Thank you for your order!
        Please visit again soon.
═══════════════════════════════════════
`;

  return receipt;
};

export const formatCurrency = (amount) => {
  return `Rs.${amount.toFixed(2)}`;
};
