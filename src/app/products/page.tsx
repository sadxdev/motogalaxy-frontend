'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/products';

    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          console.error('Fetch failed:', response.status, response.statusText);
          throw new Error(`Network response was not ok: ${response.status}`);
        }
        return response.json();
      })
      .then((data: Product[]) => setProducts(data))
      .catch((err) => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="p-6 text-center">
        <p className="text-lg">Loading products...</p>
      </div>
    );

  if (error)
    return (
      <div className="p-6 text-center text-red-600">
        <p className="text-lg">{error}</p>
      </div>
    );

  if (products.length === 0)
    return (
      <div className="p-6 text-center">
        <p className="text-lg">No products found.</p>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Motogalaxy – Motorcycle Parts & Accessories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-md transition duration-200"
          >
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="mb-2">
              <span className="font-bold">Price:</span> ${product.price.toFixed(2)}
            </p>
            <p className="mb-4">{product.description}</p>
            <Link href={`/products/${product.id}`}>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
