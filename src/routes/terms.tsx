import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions · CineBenk" },
      { name: "description", content: "CineBenk Terms & Conditions." },
    ],
  }),
  component: () => <LegalPage title="Terms & Conditions" />,
});
