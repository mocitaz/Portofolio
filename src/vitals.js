// src/vitals.js
import { onCLS, onINP, onLCP } from 'web-vitals';

export function reportWebVitals(send = console.log) {
  try {
    onCLS((metric) => send({ name: metric.name, value: metric.value }));
    onINP((metric) => send({ name: metric.name, value: metric.value }));
    onLCP((metric) => send({ name: metric.name, value: metric.value }));
  } catch (e) {
    // no-op
  }
}

