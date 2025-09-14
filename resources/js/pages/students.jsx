import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/students')
            .then(response => {
                setStudents(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching students:', error);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2>Students List</h2>
            <ul>
                {students.map(student => (
                    <li key={student.id}>
                        {student.name} ({student.email})
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Students;