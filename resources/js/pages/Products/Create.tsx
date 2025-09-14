import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    description: '',
    price: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    //post(route('products.store'));
    //put('products.store');
    post('/products');
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Create Product</h1>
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
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </form>
    </div>
  );
}
