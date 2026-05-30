"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./MapComponent"), {
  ssr: false,
});

export default function MissionsPage() {
  return (
    <div style={{ padding: 16 }}>

      <div style={{ height: "600px", border: "1px solid #e5e5e5", borderRadius: 8, overflow: "hidden" }}>
        <Map />
      </div>
    </div>
  );
}
