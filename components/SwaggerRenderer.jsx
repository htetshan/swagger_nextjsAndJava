"use client";

import dynamic from "next/dynamic";
import "swagger-ui-react/swagger-ui.css";

// Client-side တွင်သာ render အလုပ်လုပ်ရန် ssr: false ပေးရမည်
const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
  loading: () => <p style={{ padding: "20px" }}>Loading Swagger UI...</p>,
});

export default function SwaggerRenderer({ spec }) {
  return (
    <div style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      <SwaggerUI spec={spec} />
    </div>
  );
}
