import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("ares-estimator");

export default function Page() {
  return <ProductPage slug="ares-estimator" />;
}
