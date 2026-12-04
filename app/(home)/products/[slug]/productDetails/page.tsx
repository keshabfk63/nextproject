import ProductDetails from "@/component/products/ProductDetails";
interface IPageProps {
  params: Promise<{ slug: string }>;
}
export default async function ProudctDetails({ params }: IPageProps) {
  const { slug } = await params;
  return (
    <>
      <ProductDetails slug={slug} />
    </>
  );
}
