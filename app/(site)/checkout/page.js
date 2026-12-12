import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";

export const metadata = { title: "Checkout | Ajrak Impex", robots: { index: false, follow: false } };

// proxy.js already sends guests to /login?from=/checkout. The site has no shopping cart,
// so checkout opens a quote request for the product the customer chose.
async function CheckoutRedirect({ searchParams }) {
  const { product = "" } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/login?from=/checkout");
  const name = String(product).slice(0, 150);
  redirect(`/account/inquiries/new?type=quote${name ? `&product=${encodeURIComponent(name)}` : ""}`);
}

export default function CheckoutPage({ searchParams }) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-500">Opening your request...</p>}>
      <CheckoutRedirect searchParams={searchParams} />
    </Suspense>
  );
}
