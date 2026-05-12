'use client'
import React from "react";
import { Container, Divider, Grid, Group, SimpleGrid, Skeleton, Text } from "@mantine/core";

const sections = [
  { label: "News",     color: "#143B88" },
  { label: "Politics", color: "#E11814" },
  { label: "Comment",  color: "#791F6E" },
  { label: "Sport",    color: "#FDC300" },
  { label: "Science",  color: "#038E3B" },
  { label: "Business", color: "#018ACB" },
  { label: "Muse",     color: "#BEC4ED" },
];

function SectionLabel({ label, color }: { label: string; color: string }) {
  return (
    <Group mb="md" align="center" gap="xs">
      <div style={{ width: 4, height: 20, backgroundColor: color, borderRadius: 2 }} />
      <Text tt="uppercase" fw={800} fz="sm" style={{ letterSpacing: "0.12em" }}>{label}</Text>
    </Group>
  );
}

function ArticleCard({ imageHeight = 200 }: { imageHeight?: number }) {
  return (
    <div>
      <Skeleton height={imageHeight} radius="sm" animate={false} mb="sm" />
      <Skeleton height={14} radius="sm" animate={false} width="30%" mb="xs" />
      <Skeleton height={20} radius="sm" animate={false} mb="xs" />
      <Skeleton height={20} radius="sm" animate={false} width="80%" mb="xs" />
      <Skeleton height={13} radius="sm" animate={false} width="50%" />
    </div>
  );
}

function ArticleRow() {
  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <Skeleton height={80} width={80} radius="sm" animate={false} style={{ flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <Skeleton height={12} radius="sm" animate={false} width="25%" mb="xs" />
        <Skeleton height={16} radius="sm" animate={false} mb="xs" />
        <Skeleton height={16} radius="sm" animate={false} width="70%" mb="xs" />
        <Skeleton height={11} radius="sm" animate={false} width="35%" />
      </div>
    </div>
  );
}

/* ── Hero ───────────────────────────────────────────── */
function Hero() {
  return (
    <Container size="xl" mt="xl" mb="md">
      <Grid style={{ "--grid-gutter": "var(--mantine-spacing-xl)" } as React.CSSProperties}>
        {/* Main story */}
        <Grid.Col span={{ base: 12, md: 7 }}>
          <ArticleCard imageHeight={460} />
        </Grid.Col>

        {/* Secondary stories */}
        <Grid.Col span={{ base: 12, md: 5 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <ArticleRow />
            <Divider />
            <ArticleRow />
            <Divider />
            <ArticleRow />
            <Divider />
            <ArticleRow />
          </div>
        </Grid.Col>
      </Grid>
    </Container>
  );
}

/* ── Latest ─────────────────────────────────────────── */
function Latest() {
  return (
    <Container size="xl" my="xl">
      <SectionLabel label="Latest" color="#000" />
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
        {Array.from({ length: 4 }).map((_, i) => (
          <ArticleCard key={i} imageHeight={160} />
        ))}
      </SimpleGrid>
    </Container>
  );
}

/* ── Section row ────────────────────────────────────── */
function SectionRow({ label, color }: { label: string; color: string }) {
  return (
    <Container size="xl" my="xl">
      <SectionLabel label={label} color={color} />
      <Grid style={{ "--grid-gutter": "var(--mantine-spacing-lg)" } as React.CSSProperties}>
        {/* Lead article */}
        <Grid.Col span={{ base: 12, sm: 5 }}>
          <ArticleCard imageHeight={280} />
        </Grid.Col>
        {/* Supporting articles */}
        <Grid.Col span={{ base: 12, sm: 7 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <ArticleRow />
            <Divider />
            <ArticleRow />
            <Divider />
            <ArticleRow />
          </div>
        </Grid.Col>
      </Grid>
    </Container>
  );
}

/* ── Page ───────────────────────────────────────────── */
export default function Home() {
  return (
    <div style={{ width: "100%", flex: 1 }}>
      <Hero />
      {sections.map(({ label, color }, i) => (
        <div key={label}>
          <Divider mx="xl" />
          {i === 0 ? <Latest /> : null}
          {i === 0 ? <Divider mx="xl" /> : null}
          <SectionRow label={label} color={color} />
        </div>
      ))}
    </div>
  );
}
