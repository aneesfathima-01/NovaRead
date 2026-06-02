"use client";

import dynamic from "next/dynamic";

export const OrbitalReaderShell = dynamic(
  () => import("./OrbitalReader").then((mod) => mod.OrbitalReader),
  { ssr: false }
);
