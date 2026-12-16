import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · CineBenk" },
      { name: "description", content: "CineBenk Privacy Policy." },
    ],
  }),
  component: () => <LegalPage title="Privacy Policy" />,
});
