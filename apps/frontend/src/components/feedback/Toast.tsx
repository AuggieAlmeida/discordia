"use client";

import { Toaster } from 'react-hot-toast';

export function ToastViewport() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#0f172a',
          color: '#f8fafc',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          borderRadius: '12px',
          padding: '12px 16px'
        },
        success: {
          iconTheme: {
            primary: '#7c3aed',
            secondary: '#0f172a'
          }
        }
      }}
    />
  );
}


