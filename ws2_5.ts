let inventory: [string, number, number][] = [
    ["Laptop", 999.99, 10],
    ["Smartphone", 599.99, 25],
    ["Tablet", 299.99, 15],
    ["Monitor", 199.99, 20],
    ["Keyboard", 49.99, 30]
];

for (let item of inventory) {
    console.log(`Product: ${item[0]}, Price: $${item[1]}, Quantity: ${item[2]}`);
}