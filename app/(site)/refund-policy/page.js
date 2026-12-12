import LegalPage from "@/components/LegalPage";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Refund, Return & Shipping Policy | Ajrak Impex", description: "How orders, shipping, returns and refunds work with Ajrak Impex." };

export default function RefundPolicyPage() {
  return <LegalPage doc={legalDocuments.refund} />;
}
