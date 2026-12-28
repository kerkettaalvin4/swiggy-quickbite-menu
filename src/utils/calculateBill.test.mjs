import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBill } from './calculateBill.ts';

test('T1: empty cart has no charges', () => {
  assert.deepEqual(calculateBill(0), {
    itemTotalPaise: 0, deliveryFeePaise: 0, gstPaise: 0, toPayPaise: 0,
  });
});

test('T2: item total below ₹199 has ₹40 delivery', () => {
  assert.deepEqual(calculateBill(19899), {
    itemTotalPaise: 19899, deliveryFeePaise: 4000, gstPaise: 995, toPayPaise: 24894,
  });
});

test('T3: item total at ₹199 has ₹30 delivery', () => {
  assert.deepEqual(calculateBill(19900), {
    itemTotalPaise: 19900, deliveryFeePaise: 3000, gstPaise: 995, toPayPaise: 23895,
  });
});

test('T4: item total at ₹499 has free delivery', () => {
  assert.deepEqual(calculateBill(49900), {
    itemTotalPaise: 49900, deliveryFeePaise: 0, gstPaise: 2495, toPayPaise: 52395,
  });
});

test('T5: GST rounds to the nearest paisa', () => {
  assert.deepEqual(calculateBill(11), {
    itemTotalPaise: 11, deliveryFeePaise: 4000, gstPaise: 1, toPayPaise: 4012,
  });
});
