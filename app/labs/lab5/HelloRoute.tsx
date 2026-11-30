"use client";
import { useState, useEffect } from "react";
import * as client from "./client";
export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <div id="wd-hello-route">
      <h4>GET /api/lab5/hello (Next.js Route Handler)</h4>
      <pre className="rounded bg-neutral-100 p-3 text-sm">
        {JSON.stringify(hello, null, 2)}
      </pre>
    </div>
  );
}
