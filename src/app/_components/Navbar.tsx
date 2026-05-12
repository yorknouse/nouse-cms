"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Box, Burger, Drawer, Group, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

const links = [
  { label: "News",     href: "/news",     color: "#143B88" },
  { label: "Politics", href: "/politics", color: "#E11814" },
  { label: "Comment",  href: "/comment",  color: "#791F6E" },
  { label: "Sport",    href: "/sport",    color: "#FDC300" },
  { label: "Science",  href: "/science",  color: "#038E3B" },
  { label: "Business", href: "/business", color: "#018ACB" },
  
  { label: "Muse",     href: "/muse",     color: "#BEC4ED" },
];

const Logo = ({ height, invert }: { height: number; invert?: boolean }) => (
  <Link href="/" style={{ display: "flex" }}>
    <img
      src="/nouse-logo-print.svg"
      alt="Nouse"
      style={{ height, filter: invert ? "brightness(0) invert(1)" : undefined }}
    />
  </Link>
);

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, { open, close }] = useDisclosure(false);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <>
      {/* Desktop logo banner */}
      <Box
        visibleFrom="sm"
        style={{ display: "flex", justifyContent: "center", backgroundColor: "white", padding: "16px", borderBottom: "1px solid rgba(0,0,0,0.15)" }}
      >
        <Logo height={40} />
      </Box>

      <Box
        component="nav"
        style={{ position: "sticky", top: 0, zIndex: 100, backgroundColor: "black", color: "white", borderBottom: "1px solid rgba(255,255,255,0.15)" }}
      >
        {/* Desktop links */}
        <Group justify="center" gap="xl" visibleFrom="sm" p="md">
          {links.map(({ label, href, color }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "white",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontSize: "0.875rem",
                  borderBottom: `3px solid ${active || hovered === color ? color : "transparent"}`,
                  paddingBottom: "4px",
                }}
                onMouseEnter={() => setHovered(color)}
                onMouseLeave={() => setHovered(null)}
              >
                {href === "/muse"
                  ? <img src="/muse_logo.png" alt="Muse" style={{ height: "20px", marginTop: "8px" }} />
                  : label}
              </Link>
            );
          })}
        </Group>

        {/* Mobile bar */}
        <Box hiddenFrom="sm" style={{ position: "relative", display: "flex", alignItems: "center", padding: "12px 16px" }}>
          <Burger opened={drawerOpen} onClick={drawerOpen ? close : open} color="white" size="sm" aria-label="Toggle menu" />
          <Box style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            <Logo height={28} invert />
          </Box>
        </Box>
      </Box>

      <Drawer
        opened={drawerOpen}
        onClose={close}
        size="xs"
        padding="lg"
        title={<Logo height={28} invert />}
        styles={{
          header: { backgroundColor: "#000", color: "#fff" },
          body: { backgroundColor: "#000" },
          close: { color: "#fff" },
        }}
      >
        <Stack gap="lg">
          {links.map(({ label, href, color }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              style={{
                display: "flex",
                alignItems: "center",
                color: "white",
                textDecoration: "none",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                fontSize: "1.125rem",
                borderLeft: `3px solid ${color}`,
                paddingLeft: "12px",
                fontWeight: pathname.startsWith(href) ? 700 : 400,
              }}
            >
              {href === "/muse"
                ? <img src="/muse_logo.png" alt="Muse" style={{ height: "20px" }} />
                : label}
            </Link>
          ))}
        </Stack>
      </Drawer>
    </>
  );
}
