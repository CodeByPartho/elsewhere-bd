import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import BudgetCalculatorClient from "@/components/BudgetCalculatorClient";

export const metadata: Metadata = {
  title: "BDT Study Cost Calculator — India vs. Malaysia",
  description:
    "Estimate annual and full-degree tuition, accommodation, living expenses, and visa setup costs in Bangladeshi Taka (BDT) for India and Malaysia.",
};

export default function BudgetCalculatorPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs
        items={[
          { label: "Tools", href: "/courses" },
          { label: "BDT Study Budget Calculator" },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">Financial Planning Tool</p>
        <h1>
          Estimate your total study budget in <em>BDT.</em>
        </h1>
        <p className="lead">
          Adjust tuition band, scholarship waiver, housing type, and lifestyle
          to compare annual and full-degree outlays between India and Malaysia.
        </p>
      </header>

      <BudgetCalculatorClient />
    </main>
  );
}
