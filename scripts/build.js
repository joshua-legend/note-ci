// 연습용으로 일부러 느리게 만든 검사
import { setTimeout } from "node:timers/promises";

for (let i = 1; i <= 1000; i++) await setTimeout(30);
console.log("화면 1000개 확인");
