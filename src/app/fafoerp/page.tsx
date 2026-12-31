import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("fafo-erp");

export default function Page() {
  return <ProductPage slug="fafo-erp" />;
}
