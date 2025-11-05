"use client";

import Navbar from "@/components/Navbar";
import { APP_STORAGE_KEY, setInitialData } from "@/lib/redux/slice";
import { AppShell, Burger } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function Main({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const dispatch = useDispatch();

  useEffect(() => {
    const persistedData =
      typeof window !== "undefined" && localStorage.getItem(APP_STORAGE_KEY)
        ? JSON.parse(localStorage.getItem(APP_STORAGE_KEY) ?? "{}")
        : {};

    dispatch(setInitialData(persistedData));
  });

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
    >
      <AppShell.Header>
        <div className="flex items-center h-full gap-4 p-4">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <div className="text-2xl">Kasagi List</div>
        </div>
      </AppShell.Header>

      <AppShell.Navbar>
        <Navbar />
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}

export default Main;
