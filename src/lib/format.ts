export function formatPeso(amount: number): string { // Number in, text out
    return "₱" + amount.toLocaleString("en-PH"); // 1500 becomes "₱1,500"
  }