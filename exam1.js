

const books = [
{
id: 1, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", yearPublished: 1960, price: 18.99, publisher: { name: "J.B. Lippincott & Co.", location: "Philadelphia" }
},
{
id: 2, title: "1984", author: "George Orwell", genre: "Dystopian", yearPublished: 1949, price: 15.99, publisher: { name: "Secker & Warburg", location: "London" }
},
{
id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", yearPublished: 1925, price: 10.99, publisher: { name: "Charles Scribner's Sons", location: "New York" }
},
{
id: 4, title: "Moby Dick", author: "Herman Melville", genre: "Adventure", yearPublished: 1851, price: 12.99, publisher: { name: "Harper & Brothers", location: "New York" }
},
{
id: 5, title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", yearPublished: 1813, price: 9.99, publisher: { name: "T. Egerton", location: "London" }
} ];
// Instructions: Write JavaScript programs to solve the following questions using the given books array.

// 1. Display the titles of all books along with their authors.
books.forEach((book) => {
    console.log(book.title,book.author);
});

// 2. Find all books that were published before 1950 and display their complete details.
console.log("------------------before 1950---------------------");

let result = books.filter((book) => {
    return book.yearPublished < 1950;
});

console.log(result);


// 3. Display the details of all books published in London.
console.log("-----------published in London---------------");

let res = books.filter((book) => {
    return book.publisher.location === "London";
});

console.log(res);



// 4. Find the book with the highest price.
console.log("----------------highest price--------------------");




// 5. Calculate the total price of all books.
console.log("------------------total price of all books-------------------");
let total = books.reduce((sum,book) => {
    return sum+book.price;
}, 0);

console.log(total);


// 6. Check whether all books belong to the same genre. Display the result as a boolean value.

// 7. Find whether there is any book published after the year 2000.
console.log("-----------------published after 2000-------------");
let ress = books.some((book) => {
    return book.yearPublished > 2000;
});

console.log(ress);



// 8. Create a function that accepts a book ID and returns the corresponding book details.

// 9. Create a function that accepts a publisher's location and displays all books published in that location.

// 10. Create a function that accepts a genre as an argument and returns the average price of books belonging to that genre.