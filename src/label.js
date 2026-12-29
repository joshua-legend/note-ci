import { yen } from "./Price.js";
import { discount } from "./sale.js";

export const saleLabel = (price, off) => yen(discount(price, off));
