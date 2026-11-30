import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { getPolicyDocument } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Business Analysis School collects, uses, and protects personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <PolicyPage policyKey="privacy" document={getPolicyDocument("privacy")} />;
}
