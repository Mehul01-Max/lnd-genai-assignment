import assert from "node:assert";
import { searchProduct, filterProducts, checkStock } from "./products.js";

const macbook = searchProduct("macbook air");
assert.strictEqual(macbook.found, true);
assert.strictEqual(macbook.products[0].price, 90000);

assert.strictEqual(searchProduct("iPhone").found, false);

const budgetLaptops = filterProducts({ category: "laptop", maxPrice: 60000 });
assert.deepStrictEqual(
  budgetLaptops.products.map((product) => product.name),
  ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"],
);

const ramLaptops = filterProducts({ category: "laptops", maxPrice: 60000, minRamGB: 16 });
assert.deepStrictEqual(
  ramLaptops.products.map((product) => product.name),
  ["ASUS Vivobook", "Dell Inspiron"],
);
assert.strictEqual(ramLaptops.products[1].available, false);

const accessories = filterProducts({ category: "accessories", maxPrice: 3500 });
assert.strictEqual(accessories.count, 2);

assert.strictEqual(filterProducts({ category: "accessories", minRamGB: 8 }).count, 0);
assert.strictEqual(filterProducts({ category: "laptop", minRamGB: 64 }).count, 0);

assert.strictEqual(checkStock("Dell Inspiron").products[0].available, false);
assert.strictEqual(checkStock("Logitech Mouse").products[0].stock, 20);
assert.strictEqual(checkStock("Nokia 3310").found, false);

console.log("All shopping tests passed");
