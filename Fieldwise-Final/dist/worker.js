import * as ai from "./ai.js";
self.onmessage = async ({ data: { id, method, args } }) => {
  try {
    if (method === "load")
      args.push(({ status, file, progress }) => {
        if (status === "progress")
          self.postMessage({ id, update: { status, file, progress } });
      });
    const value = await ai[method](...args);
    self.postMessage({ id, value });
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};
