"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type HealthResponse = {
  status: string;
  db: string;
  timestamp: string;
};

export default function StatusPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      setError("NEXT_PUBLIC_API_URL no está configurada.");
      return;
    }
    axios
      .get<HealthResponse>(`${apiUrl}/api/health`)
      .then((res) => setHealth(res.data))
      .catch((err) =>
        setError(err.message ?? "No se pudo contactar al backend.")
      );
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold">Estado del sistema</h1>
      {health && (
        <pre className="rounded-lg bg-gray-100 p-4 text-left text-sm dark:bg-gray-900">
          {JSON.stringify(health, null, 2)}
        </pre>
      )}
      {error && <p className="text-red-500">{error}</p>}
      {!health && !error && <p>Consultando backend…</p>}
    </main>
  );
}
