import { getProducts } from "@/lib/db";
import WishlistButton from "@/components/WishlistButton";
import { Star } from "lucide-react";

export default async function RecommendationsPage() {
  const products = getProducts();
  const recommended = products.filter((p) => p.inventory > 15).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-4">
          Recommended for You
        </h1>
        <span className="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold">
          ⚡ Server Components
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommended.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="bg-gradient-to-br from-teal-200 to-cyan-300 h-48 rounded-xl mb-4 flex items-center justify-center">
              <Star size={80} className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{p.description}</p>
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-black text-indigo-600">
                ${p.price}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                {p.inventory} available
              </span>
            </div>
            <WishlistButton product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
