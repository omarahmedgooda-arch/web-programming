// Lecture 08 - Try It Yourself (open the console with F12)

// ---------- Functions ----------

// 1. normal function
function initialsLong(first, last) {
  return `${first[0]}.${last[0]}.`;
}

// 2. the same function as a one-line arrow function
const initials = (first, last) => `${first[0]}.${last[0]}.`;

// 3. default parameter
const repeat = (text, times = 2) => Array(times).fill(text).join(" ");

console.log(initialsLong("Ahmed", "Said")); // "A.S."
console.log(initials("Omar", "Gooda"));     // "O.G."
console.log(repeat("hi"));                  // "hi hi"
console.log(repeat("hi", 3));               // "hi hi hi"

// ---------- Arrays ----------

const products = [
  { name: "Pen", price: 5, stock: 100 },
  { name: "Book", price: 40, stock: 0 },
  { name: "Bag", price: 90, stock: 7 },
];

// 1. names of the products that are in stock
const inStock = products.filter((p) => p.stock > 0).map((p) => p.name);
console.log(inStock); // ["Pen", "Bag"]

// 2. each name with its price
const labels = products.map((p) => `${p.name} - ${p.price} EGP`);
console.log(labels); // ["Pen - 5 EGP", "Book - 40 EGP", "Bag - 90 EGP"]

// 3. total value of the stock (price * stock)
const total = products.reduce((sum, p) => sum + p.price * p.stock, 0);
console.log(total); // 1130

// 4. is any product more expensive than 50?
const expensive = products.some((p) => p.price > 50);
console.log(expensive); // true

// show the same results on the page
const output = document.querySelector("#output");
[
  `initials("Ahmed", "Said") -> ${initialsLong("Ahmed", "Said")}`,
  `initials("Omar", "Gooda") -> ${initials("Omar", "Gooda")}`,
  `repeat("hi") -> ${repeat("hi")}`,
  `repeat("hi", 3) -> ${repeat("hi", 3)}`,
  `in stock -> ${inStock.join(", ")}`,
  `labels -> ${labels.join(" | ")}`,
  `total stock value -> ${total} EGP`,
  `any price > 50 -> ${expensive}`,
].forEach((line) => {
  const li = document.createElement("li");
  li.textContent = line;
  output.append(li);
});
