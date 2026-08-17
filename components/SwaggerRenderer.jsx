"use client";
import dynamic from "next/dynamic";
import "swagger-ui-react/swagger-ui.css";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
  loading: () => <p>Loading docs...</p>,
});

const SwaggerRenderer = ({ url }) => {
  return (
    <div style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      <SwaggerUI url={url} />
    </div>
  );
};

export default SwaggerRenderer;
