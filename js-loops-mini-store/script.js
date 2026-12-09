// The inventory array stores all of the store's products in one collection.
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples"];

console.log("Store Inventory:");

// The counter starts at 0 because JavaScript arrays use zero-based indexes.
for (let i = 0; i < inventory.length; i++) {

    // inventory.length checks how many products are in the array.
    // The loop stops when the counter is no longer less than that number.

    // Each repetition prints the product at the current array index.
    console.log(inventory[i]);
}