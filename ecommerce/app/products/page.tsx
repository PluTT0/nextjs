import ProductList from "../ProductList";
import { products } from "../product-data";

export default function ProductsPage() {
  return (
    <>
        <div className="container alaign-center mx-auto p-8">
          <h1>All products</h1>
          <ProductList products={products} />
        </div>
    </>
  );
};