"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#0B1B2A",
          color: "#fff",
        },
        success: {
          style: {
            background: "#1f7a4d",
          },
        },
        error: {
          style: {
            background: "#b91c1c",
          },
        },
      }}
    />
  );
}
