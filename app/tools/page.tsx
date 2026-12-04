import type { Metadata } from "next";
import Tools from "../components/tools";

export const metadata: Metadata = {
  title: "Mortgage Calculators",
  description:
    "Estimate your mortgage payment, affordability, refinance savings and more with Eric P. Rosberg's mortgage calculators.",
};

export default function Page() {
  return <Tools />;
}
