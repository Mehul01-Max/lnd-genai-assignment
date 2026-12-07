import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { searchProduct, filterProducts, checkStock } from "./products.js";

export const searchProductTool = tool(
  async ({ productName }) => {
    console.log("Tool executed: search_product, productName =", productName);
    return JSON.stringify(searchProduct(productName));
  },
  {
    name: "search_product",
    description:
      "Look up a product in OUR STORE by name and get its price, stock and specifications. Prices are in INR.",
    schema: z.object({
      productName: z.string().describe("Product name, for example MacBook Air"),
    }),
  },
);

export const filterProductsTool = tool(
  async (input) => {
    console.log("Tool executed: filter_products, input =", JSON.stringify(input));
    return JSON.stringify(filterProducts(input));
  },
  {
    name: "filter_products",
    description:
      "Filter OUR STORE products by category, maximum price (inclusive) and minimum RAM. Categories: laptop, accessories. Each product in the result shows stock and an available flag. Prices are in INR.",
    schema: z.object({
      category: z.string().describe("Product category: laptop or accessories"),
      maxPrice: z.number().nonnegative().optional().describe("Maximum price in INR, inclusive"),
      minRamGB: z.number().positive().optional().describe("Minimum RAM in GB, for example 16"),
    }),
  },
);

export const checkStockTool = tool(
  async ({ productName }) => {
    console.log("Tool executed: check_stock, productName =", productName);
    return JSON.stringify(checkStock(productName));
  },
  {
    name: "check_stock",
    description: "Check whether a product is available in OUR STORE and how many units are in stock.",
    schema: z.object({
      productName: z.string().describe("Product name, for example Dell Inspiron"),
    }),
  },
);

export const shoppingTools = [searchProductTool, filterProductsTool, checkStockTool];
