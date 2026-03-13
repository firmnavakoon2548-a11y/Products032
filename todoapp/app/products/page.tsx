import ProductCard from "./ProductCard";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products");
  return res.json();
}

const ProductPage = async () => {
  const products = await getProducts();

  return (
    <>
      <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
};

export default ProductPage;
