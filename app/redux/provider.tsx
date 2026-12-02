"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { makeStore, type AppStore } from "@/store/store";

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  const started = useRef(false);
  const store = storeRef.current ??= makeStore();

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    persistStore(store);
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
