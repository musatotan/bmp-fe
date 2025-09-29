"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { NavHeader } from "@/components/features/NavHeader";

interface ClientProvidersProps {
  children: React.ReactNode;
}

export function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <Provider store={store}>
      <NavHeader />
      <main className="relative z-10">{children}</main>
    </Provider>
  );
}
