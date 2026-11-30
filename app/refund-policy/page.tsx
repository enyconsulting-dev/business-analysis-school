import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { getPolicyDocument } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Review refund eligibility and request information for Business Analysis School programs and products.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <PolicyPage policyKey="refund" document={getPolicyDocument("refund")} />;
}
