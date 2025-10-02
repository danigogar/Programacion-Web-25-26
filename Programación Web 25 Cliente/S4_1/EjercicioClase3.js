const bookArray = [
    { title: "1984", author: "George Orwell", year: 1949, price: 15.99 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, price: 10.99 },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, price: 12.99 },
    { title: "Brave New World", author: "Aldous Huxley", year: 1932, price: 14.99 },
    { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, price: 11.99 }
];

const selectedTitles = ['1984', 'To Kill a Mockingbird', 'Brave New World'];

// Crear una función que filtre y ordene libros por precio y devuelva los libros seleccionados con la información de título y autor. La función recibe una lista de libros separados por comas como parámetro.
function getAffordableBooks(books, ...selectedTitles) {
    return books.filter(book => selectedTitles.includes(book.title))
                .sort((a, b) => a.price - b.price)
                .map(book => ({ title: book.title, author: book.author}));
}

const affordableBooks = getAffordableBooks(bookArray, ...selectedTitles );
console.log("Libros seleccionados:", affordableBooks);