"use client";

import { Provider, useDispatch } from "react-redux";
import { store } from "./store";
import { useEffect, useState } from "react";
import { setAuth } from "./slices/authSlice";

function InitAuth({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      dispatch(
        setAuth({
          token,
          user: JSON.parse(user),
        })
      );
    }

    setLoading(false);
  }, [dispatch]);

  // wait before render
  if (loading) return null;

  return <>{children}</>;
}

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <InitAuth>{children}</InitAuth>
    </Provider>
  );
}