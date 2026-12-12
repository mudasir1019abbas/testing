import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Copyright & Image Credits | Ajrak Impex", description: "Ownership of content and images on the Ajrak Impex website, and how to report a problem." };

export default function CopyrightPage() {
  return <LegalPage doc={legalDocuments.copyright} />;
}
