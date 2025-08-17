import React, { useEffect, useState } from 'react';
import { getSingleBook } from '../graphql-client/queries';
import { useQuery } from '@apollo/client';

const BookDetails = ({ bookId }) => {
    console.log("Book ID:", bookId);
    const { loading, error, data } = useQuery(getSingleBook, { variables: { id: bookId } });


    if (loading) return <div>Loading book details...</div>;

    if (!loading && error) {

        console.error("Error loading book details:", error.message);
        return <div>Error loading book details.</div>;
    }

    const book = !loading && !error ? data.book : null;

    return (
        book && (
            <div className="book-details">
                <h2>{book.name}</h2>
                <p><strong>Genre:</strong> {book.genre}</p>
                <p><strong>Author:</strong> {book.author?.name}</p>
                <p><strong>Age:</strong> {book.author?.age}</p>
                <h3>All books by this author:</h3>
                <ul>
                    {book.author?.books?.map(b => (
                        <li key={b.id}>{b.name}</li>
                    ))}
                </ul>
            </div>
        )
    );
};

export default BookDetails;