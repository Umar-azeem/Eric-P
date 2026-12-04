import type { Metadata } from "next";
import Contact from "../components/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Eric P. Rosberg, Loan Originator. Call 603-817-6004, direct 561-855-1178, or email eric.rosberg@myccmortgage.com.",
};

export default function Page() {
  return <Contact />;
}
