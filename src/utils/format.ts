export function formatTime(date: Date) {
  return date.toLocaleString("zh-CN", {
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

export function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}
