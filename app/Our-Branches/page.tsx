import type { Metadata } from "next";
import Branches from "../components/Branches";

export const metadata: Metadata = {
  title: "Office Location",
  description:
    "Visit Eric P. Rosberg, Loan Originator, at 100 N. 18th Street, Ste. 1400, Philadelphia, PA 19103.",
};

export default function Page() {
  return <Branches />;
}
