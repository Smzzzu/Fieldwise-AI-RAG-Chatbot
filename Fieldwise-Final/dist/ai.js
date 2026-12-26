import { pipeline, env } from "./transformers.min.js";
env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;
env.backends.onnx.wasm.wasmPaths = new URL("./", location.href).href;
let encoder, generator;
const cache = new Map();
export async function load(type, progress_callback) {
  if (type === "search")
    encoder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
      dtype: "q8",
      device: "wasm",
      progress_callback,
    });
  else
    generator = await pipeline(
      "text-generation",
      "onnx-community/Qwen2.5-0.5B-Instruct",
      { dtype: "q4", device: "wasm", progress_callback },
    );
}
export function clear() {
  cache.clear();
}
export async function rank(q, items) {
  const vector = async (t) =>
    (await encoder(t, { pooling: "mean", normalize: true })).data;
  const query = await vector(q),
    scores = [];
  for (const item of items) {
    if (!cache.has(item.text)) cache.set(item.text, await vector(item.text));
    scores.push(cache.get(item.text).reduce((s, v, i) => s + query[i] * v, 0));
  }
  return scores;
}
export async function generate(messages) {
  const result = await generator(messages, {
    max_new_tokens: 150,
    do_sample: false,
    return_full_text: false,
  });
  let t = result[0].generated_text;
  return typeof t === "string" ? t : t.at(-1).content;
}
