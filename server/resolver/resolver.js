const { addAuthor, addBook } = require('../data/db');
const {books, authors} = require('../data/static');
const Author = require('../model/Author');
const Book = require('../model/Book');


const resolver = {
    Query: {
        books: async (parent, args, {mongoDataMethods}) => {
            return await mongoDataMethods.getAllBooks();
        },
        book: async (parent, args, {mongoDataMethods}) => {
            const bookId = args.id;
            return await mongoDataMethods.getBookById(bookId);
        },
        authors: async (parent, args, {mongoDataMethods}) => {
            return await mongoDataMethods.getAllAuthors();
        },
        author: async (parent, args, {mongoDataMethods}) => {
            const authorId = parseInt(args.id);
            return await mongoDataMethods.getAuthorById(authorId);
        }
    },
    Book: {
            author: async (book, args, {mongoDataMethods}) => {
            return await mongoDataMethods.getAuthorById(book.authorId);
        }
    },
    Author: {
        books: async (author, args, {mongoDataMethods}) => {
            return await mongoDataMethods.getAllBooks().then(books => {
                return books.filter(book => book.authorId == author.id);
            });
        }
    }
    // Mutation resolvers
    ,
    Mutation: {
        addAuthor: async (parent, args, {mongoDataMethods}) => {
            return await mongoDataMethods.addAuthor(args);
        },
        addBook: async (parent, args, {mongoDataMethods}) => {
            return await mongoDataMethods.addBook(args);
        }
    }
}
module.exports = resolver