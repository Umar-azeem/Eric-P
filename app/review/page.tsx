import type { Metadata } from "next";
import Reviews from "../components/Reviews";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read verified client reviews for Eric P. Rosberg, Loan Originator (NMLS 1691120), on his Zillow lender profile.",
};

export default function Page() {
  return <Reviews />;
}
