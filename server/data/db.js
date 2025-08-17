const Book = require('../model/Book');
const Author = require('../model/Author');

const mongoDataMethods = {
    getAllBooks: async () => {
        return await Book.find();
    },
    getBookById: async (id) => {
        return await Book.findById(id);
    },
    addBook: async (bookData) => {
        const newBook = new Book(bookData);
        return await newBook.save();
    },
    getAllAuthors: async () => {
        return await Author.find();
    },
    getAuthorById: async (id) => {
        return await Author.findById(id);
    },
    addAuthor: async (authorData) => {
        const newAuthor = new Author(authorData);
        return await newAuthor.save();
    }
};

module.exports = mongoDataMethods;