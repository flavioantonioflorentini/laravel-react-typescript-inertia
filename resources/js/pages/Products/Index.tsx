import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Product } from './types';

interface Props {
  products: Product[];
}

export default function Index({ products }: Props) {
  //const { flash } = usePage().props as { flash: { success?: string } };

  function route(name: string, params?: number | string): string {
    // Simple implementation for demonstration purposes
    switch (name) {
      case 'products.create':
        return '/products/create';
      case 'products.edit':
        return `/products/${params}/edit`;
      case 'products.destroy':
        return `/products/${params}`;
      default:
        return '/';
    }
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Products</h1>

      {/*flash.success && <div className="text-green-500 mb-4">{flash.success}</div>*/}

      <Link
        href={route('products.create')}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        + Add Product
      </Link>

      <table className="mt-4 w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border px-4 py-2">{product.name}</td>
              <td className="border px-4 py-2">${product.price}</td>
              <td className="border px-4 py-2 space-x-2">
                <Link
                  href={route('products.edit', product.id)}
                  className="text-blue-600"
                >
                  Edit
                </Link>
                <Link
                  as="button"
                  method="delete"
                  href={route('products.destroy', product.id)}
                  onBefore={() => confirm('Are you sure?')}
                  className="text-red-600"
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
