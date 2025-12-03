import Image from "next/image";
import Link from "next/link";
import { Product } from "./product-data";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="container mx-auto p-5 flex gap-2 items-start justify-center flex-wrap">
      {products.map((product) => (
        <div key={product.id} className="w-[220px] p-4 rounded-lg shadow-sm">
          <Link href={`/products/${product.id}`} className="block">
            <div className="relative w-[150px] h-[150px] mx-auto mb-3">
              <Image
                src={'/products-image/' + product.imageUrl}
                alt={product.name}
                fill
                className="object-cover rounded"
                sizes="(max-width: 640px) 100vw, 150px"
              />
            </div>
            <div className="mx-5">
              <h2 className="text-lg font-medium">{product.name}</h2>
              <p className="text-gray-700">${product.price}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};