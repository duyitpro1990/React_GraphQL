import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_AUTHOR } from '../graphql-client/mutations'; // Assuming you have an ADD_AUTHOR mutation defined

const AuthorForm = ({ onSubmit }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const [addAuthor] = useMutation(ADD_AUTHOR, {
        onCompleted: () => {
            setName('');
            setAge('');
        },
        onError: (error) => {
            console.error("Error adding author:", error);
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !age) return;
        addAuthor({ variables: { name, age: parseInt(age, 10) } });
    };

    return (
        <form onSubmit={handleSubmit} className="container mt-4" style={{ maxWidth: 500 }}>
            <h2 className="mb-4">Add a New Author</h2>
            <div className="mb-3 invisible">
                <label className="form-label">ID:</label>
                <input
                    className="form-control"
                    name="id"
                    id="id"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Name:</label>
                <input
                    className="form-control"
                    name="name"
                    id="name"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label" >Age:</label>
                <input
                    className="form-control"
                    name="age"
                    id="age"
                    type="number"
                    value={age}
                    onChange={e => setAge(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="btn btn-primary float-end">Add Author</button>
        </form>
    );
};

export default AuthorForm;