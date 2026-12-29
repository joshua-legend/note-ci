import { createServer } from "node:http";
import { discount } from "./sale.js";
import { coupon } from "./coupon.js";

const shop = { name: "시부야 회전스시", price: 2500 };

createServer((req, res) => {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ ...shop, sale: discount(shop.price, 10), coupon: coupon(shop.price) }));
}).listen(3000, () => console.log("서버 켜짐 3000"));
