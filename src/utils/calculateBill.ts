import type { Bill } from '../state/cartTypes';

/** Calculate cart charges using integer paise throughout. */
export function calculateBill(itemTotalPaise: number): Bill {
  const safeItemTotal = Math.max(0, Math.trunc(itemTotalPaise));
  const deliveryFeePaise = safeItemTotal === 0
    ? 0
    : safeItemTotal < 19900
      ? 4000
      : safeItemTotal < 49900
        ? 3000
        : 0;
  const gstPaise = Math.round(safeItemTotal * 0.05);

  return {
    itemTotalPaise: safeItemTotal,
    deliveryFeePaise,
    gstPaise,
    toPayPaise: safeItemTotal + deliveryFeePaise + gstPaise,
  };
}
