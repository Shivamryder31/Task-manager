"use client";

import { useEffect, useState } from "react";
import TasksPage from "./tasks/page";
import LoginPage from "./auth/login/page";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return isLoggedIn ? <TasksPage /> : <LoginPage />;
}