import { discount } from "./sale.js";

export const coupon = (price) => discount(price, 10) - 100;
