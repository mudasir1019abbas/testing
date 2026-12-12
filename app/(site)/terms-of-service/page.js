import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Terms of Service | Ajrak Impex", description: "The rules for using the Ajrak Impex website and accounts." };

export default function TermsPage() {
  return <LegalPage doc={legalDocuments.terms} />;
}
