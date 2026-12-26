// Keep CPU inference off the UI thread. Fall back when module workers are blocked.
let worker,
  sequence = 0,
  fallback;
const calls = new Map();
function start() {
  worker = new Worker(new URL("./worker.js", import.meta.url), {
    type: "module",
  });
  worker.onmessage = ({ data: { id, value, update, error } }) => {
    const call = calls.get(id);
    if (!call) return;
    if (update) {
      call.progress?.(update);
      return;
    }
    calls.delete(id);
    if (error) call.reject(new Error(error));
    else call.resolve(value);
  };
  worker.onerror = () => {
    for (const call of calls.values())
      call.reject(new Error("Worker unavailable"));
    calls.clear();
    worker.terminate();
    worker = null;
  };
}
function send(method, args, progress) {
  return new Promise((resolve, reject) => {
    if (!worker) start();
    const id = ++sequence;
    calls.set(id, { progress, resolve, reject });
    worker.postMessage({ id, method, args });
  });
}
let active = false;
export async function load(type, progress) {
  if (fallback) return fallback.load(type, progress);
  try {
    await send("load", [type], progress);
    active = true;
  } catch (e) {
    if (worker || active) throw e;
    fallback = await import("./ai.js");
    return fallback.load(type, progress);
  }
}
export const clear = () =>
  fallback ? fallback.clear() : send("clear", []).catch(() => {});
export const rank = (q, items) =>
  fallback ? fallback.rank(q, items) : send("rank", [q, items]);
export const generate = (messages) =>
  fallback ? fallback.generate(messages) : send("generate", [messages]);

// End an automatic model download without interrupting the page.
export function stopWorker() {
  if (!worker) return;
  worker.terminate();
  worker = null;
  active = false;
  for (const call of calls.values()) call.reject(new Error("Stopped"));
  calls.clear();
}
