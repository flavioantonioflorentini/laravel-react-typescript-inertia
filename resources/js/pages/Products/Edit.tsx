import React from 'react';
import { useForm } from '@inertiajs/react';
import { Product } from './types';

interface Props {
  product: Product;
}

export default function Edit({ product }: Props) {
  const { data, setData, put, processing, errors } = useForm({
    name: product.name,
    description: product.description || '',
    price: product.price,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    //put(route('products.update', product.id));
    //put('products.update', { id: Number(product.id) });
    put(`/products/${product.id}`);
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Edit Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Name</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
            className="w-full border rounded"
          />
          {errors.name && <div className="text-red-600">{errors.name}</div>}
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData('description', e.target.value)}
            className="w-full border rounded"
          />
          {errors.description && <div className="text-red-600">{errors.description}</div>}
        </div>

        <div>
          <label>Price</label>
          <input
            type="number"
            value={data.price}
            onChange={(e) => setData('price', e.target.value)}
            className="w-full border rounded"
          />
          {errors.price && <div className="text-red-600">{errors.price}</div>}
        </div>

        <button
          type="submit"
          disabled={processing}
          className="bg-blue-600 text-white px-4 py-2 rounded "
        >
          Update
        </button>
      </form>
    </div>
  );
}
