import type { Metadata } from "next";
import Branches from "../components/Branches";

export const metadata: Metadata = {
  title: "Office Location",
  description:
    "Visit Eric P. Rosberg, Loan Originator, at 146 Morning Dew Circle, Jupiter FL 33458, Philadelphia. FL 33458",
};

export default function Page() {
  return <Branches />;
}
