import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { getPolicyDocument } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the Terms of Use for the Business Analysis School website, programs, and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <PolicyPage policyKey="terms" document={getPolicyDocument("terms")} />;
}
