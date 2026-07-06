import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wholesale & Event Partnerships | Celebration Finds",
  description:
    "Partner with Celebration Finds for custom luxury favors at wholesale pricing. Serving wedding planners, corporate events, and boutiques across Canada.",
  alternates: { canonical: "/wholesale" },
};

export default function WholesaleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
