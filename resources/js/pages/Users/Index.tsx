import {Link} from '@inertiajs/react';

export default function Index({ users }: { users: Array<{ id: number; name: string }> }) {
    return (
        <div>
            <h1>All Users</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}>{user.name} <Link href={`/users/${user.id}/edit`}>Edit</Link></li>
                ))}
            </ul>
        </div>
    );
}


console.log("hello world modified");