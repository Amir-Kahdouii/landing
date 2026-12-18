import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

vi.mock('next/font/google', () => ({
  Vazirmatn: () => ({
    className: 'font-vazirmatn',
    variable: '--font-vazirmatn',
    style: { fontFamily: 'Vazirmatn' },
  }),
}));

vi.mock('next/font/local', () => ({
  default: () => ({
    className: 'font-vazirmatn',
    variable: '--font-vazirmatn',
    style: { fontFamily: 'Vazirmatn' },
  }),
}));

// jsdom exposes <dialog> without its native visibility methods.
HTMLDialogElement.prototype.showModal ??= function () { this.open = true; };
HTMLDialogElement.prototype.close ??= function () { this.open = false; };
