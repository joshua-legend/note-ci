export const discount = (price, off) => `${Math.round(price * (1 - off / 100))}엔`;
