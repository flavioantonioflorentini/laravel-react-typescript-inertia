// Edit User
import React from 'react'
import { useForm } from '@inertiajs/react'
export default function Edit({ user }: { user: { id: number; name: string; email: string } }) {
  const { data, setData, put, processing, errors } = useForm({
    id: user.id,
    name: user.name,
    email: user.email,
    password: '',
    password_confirmation: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    console.log("Submitting form with data:", data)
    e.preventDefault()
    put(`/users/${user.id}`)
    //put(route('users.update', user.id));
    // debugging
    
  }

  console.log(data)

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input
          type="text"
          value={data.name}
          onChange={e => setData('name', e.target.value)}
        />
        {errors.name && <div>{errors.name}</div>}
      </div>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={data.email}
          onChange={e => setData('email', e.target.value)}
        />
        {errors.email && <div>{errors.email}</div>}
      </div>
      <div>
        <label>Password</label>
        <input
          type="password"
          value={data.password}
          onChange={e => setData('password', e.target.value)}
        />
        {errors.password && <div>{errors.password}</div>}
      </div>
      <div>
        <label>Password Confirmation</label>
        <input
          type="password"
          value={data.password_confirmation}
          onChange={e => setData('password_confirmation', e.target.value)}
        />
        {errors.password_confirmation && <div>{errors.password_confirmation}</div>}
      </div>
      <button type="submit" disabled={processing}>Update User</button>
    </form>
  )
}   
/*
import { useForm } from '@inertiajs/react';
import React from 'react';

export default function Edit({ user }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('users.update', user.id));
    };

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Edit User</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md"
                    />
                    {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md"
                    />
                    {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
}

*/