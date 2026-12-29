import { sale } from "./sale.js";

export const coupon = (price) => sale(price, 10) - 100;
