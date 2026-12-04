import type { Metadata } from "next";
import AboutPage from "../components/about";

export const metadata: Metadata = {
  title: "About Eric",
  description:
    "Meet Eric P. Rosberg, Loan Originator (NMLS 1691120). Competitive rates and a fast, simple mortgage experience from application to closing and beyond.",
};

export default function Page() {
  return <AboutPage />;
}
