let username: string = "john_doe";
let greeting: string = `Hello, ${username}`; // Template literals work

// Number - for all numbers (no int/float distinction)
let age: number = 25;
let price: number = 99.99;
let negative: number = -10;
let hex: number = 0xff; // Hexadecimal also works

// Boolean - true or false only
let isLoggedIn: boolean = true;
let hasPermission: boolean = false;

// --------------------------------------------
// 2. WHY THIS MATTERS
// --------------------------------------------

let score: number = 100;
// score = "high";  // ❌ ERROR! Can't assign string to number

// JavaScript would allow this and cause bugs later
// TypeScript catches it immediately

// --------------------------------------------
// 3. TYPE INFERENCE - TypeScript is Smart!
// --------------------------------------------

// You don't ALWAYS need to specify types
// TypeScript can INFER them from the value

let inferredString = "hello"; // TypeScript knows this is string
let inferredNumber = 42; // TypeScript knows this is number
let inferredBoolean = true; // TypeScript knows this is boolean

// Hover over these variables in VS Code - you'll see the type!

// RULE: If TypeScript can infer, don't write the type
// RULE: If it's not obvious, write the type explicitly

// Good - inference is clear
let count = 0;

// Good - explicit when declaring without value
let userId: string;
userId = "abc123";

// --------------------------------------------
// 4. ANY TYPE - The Escape Hatch (AVOID!)
// --------------------------------------------

let anything: any = "hello";
anything = 42; // No error
anything = true; // No error
anything = {}; // No error

// WHY AVOID: You lose all TypeScript benefits
// It's like writing JavaScript again

// When you might use it:
// - Migrating old JS code gradually
// - Third-party library without types
// - Quick prototyping (then fix later)

// --------------------------------------------
// 5. UNKNOWN TYPE - Safer than any
// --------------------------------------------

let userInput: unknown = "hello";

// With 'any', you can do anything (dangerous)
// With 'unknown', you MUST check the type first

// let length = userInput.length;  // ❌ ERROR! unknown doesn't have .length

// You must narrow the type first
if (typeof userInput === "string") {
  console.log(userInput.length); // ✅ Now TypeScript knows it's a string
}

// --------------------------------------------
// 6. LITERAL TYPES - Exact Values
// --------------------------------------------

// Instead of any string, only these exact values
let direction: "left" | "right" | "up" | "down";

direction = "left"; // ✅ Works
direction = "right"; // ✅ Works
// direction = "sideways";  // ❌ ERROR! Not one of the allowed values

// let status: "pending" | "approved" | "rejected" = "pending";

// Literal numbers too
let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;
diceRoll = 3; // ✅
// diceRoll = 7;  // ❌ Not a valid dice roll

// --------------------------------------------
// 7. NULL and UNDEFINED
// --------------------------------------------

let nullValue: null = null;
let undefinedValue: undefined = undefined;

// More practically - optional values
let optionalName: string | null = null;
optionalName = "John"; // Can be string or null

// undefined often means "not yet assigned"
// null often means "intentionally empty"

console.log("Basic types loaded!");

// Two ways to write array types (both are same)
let numbers: number[] = [1, 2, 3, 4, 5];
let strings: Array<string> = ["a", "b", "c"];

// I prefer the first syntax (shorter)
let fruits: string[] = ["apple", "banana", "orange"];
let scores: number[] = [95, 87, 92, 88];
let flags: boolean[] = [true, false, true];

// TypeScript enforces the type for ALL elements
// fruits.push(123);  // ❌ ERROR! number is not string

// Mixed arrays - use union types
let mixed: (string | number)[] = [1, "two", 3, "four"];

// Array of arrays (2D array)
let matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// --------------------------------------------
// 2. OBJECTS - Inline Type
// --------------------------------------------

// Define the shape of an object inline
let user: { name: string; age: number; email: string } = {
  name: "John",
  age: 25,
  email: "john@example.com",
};

// TypeScript ensures the object matches the shape
// user.phone = "123";  // ❌ ERROR! 'phone' doesn't exist in type

// Accessing properties - full autocomplete!
console.log(user.name); // TypeScript knows this is string

// --------------------------------------------
// 3. OPTIONAL PROPERTIES
// --------------------------------------------

// Use ? to make a property optional
let product: {
  name: string;
  price: number;
  description?: string; // Optional - can be undefined
} = {
  name: "Laptop",
  price: 999,
  // description is not required
};

// Later you can add it
product.description = "A powerful laptop";

// Or check if it exists
if (product.description) {
  console.log(product.description.toUpperCase());
}

// --------------------------------------------
// 4. READONLY PROPERTIES
// --------------------------------------------

let config: {
  readonly apiKey: string;
  readonly baseUrl: string;
  timeout: number;
} = {
  apiKey: "abc123",
  baseUrl: "https://api.example.com",
  timeout: 5000,
};

config.timeout = 10000; // ✅ Can modify
// config.apiKey = "xyz";  // ❌ ERROR! Cannot assign to readonly

// --------------------------------------------
// 5. NESTED OBJECTS
// --------------------------------------------

let company: {
  name: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  employees: {
    name: string;
    role: string;
  }[]; // Array of objects
} = {
  name: "Tech Corp",
  address: {
    street: "123 Main St",
    city: "New York",
    country: "USA",
  },
  employees: [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" },
  ],
};

// Access nested properties
console.log(company.address.city); // "New York"
console.log(company.employees[0].name); // "Alice"

// --------------------------------------------
// 6. TUPLES - Fixed Length Arrays
// --------------------------------------------

// Tuple = array with fixed number of elements and types
let coordinate: [number, number] = [10, 20]; // [x, y]

// Each position has its own type
let userRecord: [number, string, boolean] = [1, "John", true];
// Position 0: number (id)
// Position 1: string (name)
// Position 2: boolean (active)

// Useful for things like:
let httpResponse: [number, string] = [200, "OK"];
let [statusCode, statusText] = httpResponse; // Destructuring works!

// Named tuples (for clarity)
let point: [x: number, y: number, z: number] = [10, 20, 30];

// --------------------------------------------
// 7. OBJECT vs object vs {}
// --------------------------------------------

// Object (capital O) - all non-primitive types
let obj1: Object = {}; // Works but not useful

// object (lowercase) - any non-primitive
let obj2: object = {}; // Better but still vague

// {} - empty object type (avoid)
let obj3: {} = {}; // Weird behavior, avoid

// BEST PRACTICE: Always define the shape explicitly
// Or use interfaces/type aliases (coming next!)

console.log("Arrays and objects loaded!");
