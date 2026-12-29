import { yen } from "./Price.js";
import { sale } from "./sale.js";

export const saleLabel = (price, off) => yen(sale(price, off));
