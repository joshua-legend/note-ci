export const isOpen = (now = new Date()) => {
  const hour = now.getHours();
  return hour >= 9 && hour < 21;
};
