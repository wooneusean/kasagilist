"use client";

import Navbar from "@/components/Navbar";
import { useAppSelector } from "@/lib/redux/hooks";
import {
  APP_STORAGE_KEY,
  setInitialData,
  toggleNavbar,
} from "@/lib/redux/slice";
import { AppShell, Box, Burger } from "@mantine/core";
import { IconDeviceTv } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function Main({ children }: { children: React.ReactNode }) {
  const isNavbarExpanded = useAppSelector(
    (state) => state.app.isNavbarExpanded
  );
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
        collapsed: { mobile: !isNavbarExpanded },
      }}
    >
      <AppShell.Header>
        <div className="flex items-center h-full gap-4 p-4">
          <Burger
            opened={isNavbarExpanded}
            onClick={() => dispatch(toggleNavbar())}
            hiddenFrom="sm"
            size="sm"
          />
          <Box
            className="flex gap-2 items-center font-bold"
            component={Link}
            href="/"
          >
            <IconDeviceTv stroke={2.5} color="#d01f25" size={32} />
            <div className="text-2xl">
              Kasagi<span className="text-[#d01f25]">List</span>
            </div>
          </Box>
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
