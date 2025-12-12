const mainStoreInventory = [
{ name: "Laptop", price: 1200, stock: 5 },
{ name: "Mouse", price: 25, stock: 0 },
{ name: "Keyboard", price: 100, stock: 12 }
];
const acquiredStoreInventory = [
{ name: "Monitor", price: 300, stock: 8 },
{ name: "Headphones", price: 50, stock: 0 },
{ name: "Webcam", price: 75, stock: 20 }
];

let unifiedInventory = [...mainStoreInventory,...acquiredStoreInventory]

let inStockItems = unifiedInventory.filter(function(element){
    return element.stock > 0;
});

let discountedInventory = inStockItems.map(function(item){
    let discountedPrice = item.price * 0.90;
     return {
    name: item.name,
    price: discountedPrice,
    stock: item.stock
  };
});

let totalValue = discountedInventory.reduce(function(accumulator, item) {
    return accumulator + (item.price * item.stock);
}, 0);

console.log("Total Inventory Value:",totalValue);