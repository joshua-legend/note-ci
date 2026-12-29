export const sale = (price, off) =>
  `${Math.round(price * (1 - off / 100)).toLocaleString("ko-KR")}엔`;
