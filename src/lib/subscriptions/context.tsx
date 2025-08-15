"use client";

import React, { createContext, useContext } from "react";
import type { Subscription } from "@/db/schema";

type SubscriptionsContextValue = Promise<Subscription[]>;

const SubscriptionsContext = createContext<SubscriptionsContextValue | null>(
  null
);

interface SubscriptionsProviderProps {
  children: React.ReactNode;
  subscriptionsPromise: Promise<Subscription[]>;
}

export function SubscriptionsProvider({
  children,
  subscriptionsPromise,
}: SubscriptionsProviderProps) {
  return (
    <SubscriptionsContext.Provider value={subscriptionsPromise}>
      {children}
    </SubscriptionsContext.Provider>
  );
}

export function useSubscriptions(): SubscriptionsContextValue {
  const context = useContext(SubscriptionsContext);

  if (!context) {
    throw new Error(
      "useSubscriptions must be used within a SubscriptionsProvider"
    );
  }

  return context;
}
