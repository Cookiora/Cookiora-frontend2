import type { Metadata } from "next";

import { CelebrationForm, CelebrationsHero } from "@/components";

const TITLE = "Celebrations and bulk orders";
const DESCRIPTION =
  "Cookiora caters weddings, engagements, birthdays, parties and office treats. Send an enquiry with your date and guest count.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} | Cookiora`, description: DESCRIPTION, type: "website" },
};

export default function CelebrationsPage() {
  return (
    <>
      <CelebrationsHero />
      <CelebrationForm />
    </>
  );
}
