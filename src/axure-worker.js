import { convertAxureToRp9, inspectAxure } from "./axure-convert.mjs";

let parsed;
self.onmessage = ({ data }) => {
  try {
    if (data.type === "read") {
      parsed = undefined;
      parsed = inspectAxure(new Uint8Array(data.buffer));
      self.postMessage({ type: "ready", ...parsed.info });
    } else if (data.type === "convert" && parsed) {
      const bytes = convertAxureToRp9(parsed);
      self.postMessage({ type: "done", bytes }, [bytes.buffer]);
    }
  } catch (error) {
    self.postMessage({ type: "error", message: error.message || "无法处理此 Axure 文件。" });
  }
};
