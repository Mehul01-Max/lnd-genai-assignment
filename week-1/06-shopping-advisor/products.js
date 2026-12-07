export const products = [
  { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
  { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
  { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
  { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
  { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
  { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 },
];

function withAvailability(product) {
  return { ...product, currency: "INR", available: product.stock > 0 };
}

function ramToNumber(ram) {
  const number = parseInt(ram, 10);
  return Number.isNaN(number) ? null : number;
}

export function searchProduct(productName) {
  const name = String(productName ?? "").trim().toLowerCase();

  if (!name) {
    return { found: false, message: "No product name was given." };
  }

  let matches = products.filter((product) => product.name.toLowerCase() === name);

  if (matches.length === 0) {
    matches = products.filter(
      (product) =>
        product.name.toLowerCase().includes(name) || name.includes(product.name.toLowerCase()),
    );
  }

  if (matches.length === 0) {
    return { found: false, productName: name, message: "No product in the store matches this name." };
  }

  return { found: true, products: matches.map(withAvailability) };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  const categoryName = String(category ?? "").trim().toLowerCase();

  const matches = products.filter((product) => {
    const categoryMatches =
      categoryName === "" ||
      product.category.includes(categoryName) ||
      categoryName.includes(product.category);

    const priceMatches = maxPrice === undefined || product.price <= maxPrice;

    const ram = ramToNumber(product.ram);
    const ramMatches = minRamGB === undefined || (ram !== null && ram >= minRamGB);

    return categoryMatches && priceMatches && ramMatches;
  });

  if (matches.length === 0) {
    return { count: 0, products: [], message: "No store products match these filters." };
  }

  return { count: matches.length, products: matches.map(withAvailability) };
}

export function checkStock(productName) {
  const result = searchProduct(productName);

  if (!result.found) {
    return result;
  }

  return {
    found: true,
    products: result.products.map((product) => ({
      name: product.name,
      stock: product.stock,
      available: product.available,
    })),
  };
}
