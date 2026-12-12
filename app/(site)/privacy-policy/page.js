import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Privacy Policy | Ajrak Impex", description: "How Ajrak Impex collects, uses and protects your personal information." };

export default function PrivacyPolicyPage() {
  return <LegalPage doc={legalDocuments.privacy} />;
}
