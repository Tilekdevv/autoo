"use client";

import { AppProvider } from "@/contexts/AppContext";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppProvider>{children}</AppProvider>;
}
