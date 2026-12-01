"use client"

import dynamic from "next/dynamic"

const CinematicLanding = dynamic(
  () => import("@/components/CinematicLanding"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          minHeight: "100svh",
          display: "grid",
          placeItems: "center",
          background: "#07070a",
          color: "#9b9ba8",
          fontFamily: "system-ui, sans-serif",
          letterSpacing: "0.08em",
          fontSize: "0.85rem",
        }}
      >
        <p>Loading IVORA…</p>
      </div>
    ),
  }
)

export default function Home() {
  return <CinematicLanding />
}
