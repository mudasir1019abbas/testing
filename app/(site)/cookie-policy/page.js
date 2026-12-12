import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Cookie Policy | Ajrak Impex", description: "Which cookies the Ajrak Impex website uses and how to manage them." };

export default function CookiePolicyPage() {
  return <LegalPage doc={legalDocuments.cookies} />;
}
