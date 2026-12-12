import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Disclaimer | Ajrak Impex", description: "Important notes about the information on the Ajrak Impex website." };

export default function DisclaimerPage() {
  return <LegalPage doc={legalDocuments.disclaimer} />;
}
