const data = {
  products: [
    { id: 1, name: "Laptop", price: 1000, stock: 10 },
    { id: 2, name: "Phone", price: 500, stock: 20 },
    { id: 3, name: "Tablet", price: 300, stock: 15 },
    { id: 4, name: "Headphones", price: 100, stock: 30 },
    { id: 5, name: "Monitor", price: 200, stock: 8 },
  ],
  users: [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      age: 25,
      city: "New York",
      isActive: true,
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob.smith@example.com",
      age: 30,
      city: "Los Angeles",
      isActive: false,
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie.brown@example.com",
      age: 35,
      city: "Chicago",
      isActive: true,
    },
    {
      id: 4,
      name: "Diana Prince",
      email: "diana.prince@example.com",
      age: 28,
      city: "San Francisco",
      isActive: true,
    },
  ],
};

module.exports = data;
