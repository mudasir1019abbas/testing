import { api } from "@/lib/api";

// A blog page can show many cards. Instead of one request per card, cards that
// ask for their like/comment counts within the same 30 ms share one request.
let queue = [];
let timer = null;

export function loadEngagement(key) {
  return new Promise((resolve, reject) => {
    queue.push({ key, resolve, reject });
    clearTimeout(timer);
    timer = setTimeout(sendBatch, 30);
  });
}

async function sendBatch() {
  const batch = queue;
  queue = [];
  const keys = [...new Set(batch.map((item) => item.key))];
  try {
    const { items } = await api(`/engagement?keys=${encodeURIComponent(keys.join(","))}`);
    batch.forEach((item) => item.resolve(items[item.key]));
  } catch (err) {
    batch.forEach((item) => item.reject(err));
  }
}
