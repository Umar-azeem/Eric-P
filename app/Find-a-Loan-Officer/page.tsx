import type { Metadata } from "next";
import Find from "../components/find";

export const metadata: Metadata = {
  title: "Your Loan Originator",
  description:
    "Work directly with Eric P. Rosberg, Loan Originator, NMLS 1691120. Call 603-817-6004.",
};

export default function Page() {
  return <Find />;
}
