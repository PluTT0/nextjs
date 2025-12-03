import NotFoundPage from "@/app/not-found";
import Image from "next/image";
import { products } from "@/app/product-data";

export default async function ProductDetailPage({params}: {params: {id: string}}){
  const { id } = await params;
  const product = products.find(p => p.id === id);

  if (!product) {
    return <NotFoundPage />;
  }

  return (
    <div className="container mx-auto p-8 flex flex-col md:flex-row gap-8">
      <div className="md:w-1/2 mb-4 mb:mb-0 md:mr-8 flex items-center justify-center">
        <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
          <Image
            src={'/products-image/' + product.imageUrl}
            alt={product.name}
            fill
            className="object-cover rounded-lg shadow-md"
            sizes="(max-width: 640px) 100vw, 450px"
          />
        </div>
      </div>
      <div className="md:w1/2"> 
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <h3 className="text-2xl text-gray-600 mb-6">${product.price}</h3>
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700">{product.description}</p>
      </div>
    </div>
  );
}