import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

const client = axios.create({ baseURL: BASE_URL });

// POST /api/single — one image in, extracted text + QR back
export async function scanSingle(file) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await client.post("/single", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data; // { text, qrBase64 }
}

// POST /api/multi — many images in, PDF blob back
export async function scanBatch(files) {
  const form = new FormData();
  files.forEach((f) => form.append("files", f));
  const { data } = await client.post("/multi", form, {
    headers: { "Content-Type": "multipart/form-data" },
    responseType: "blob",
  });
  return data;
}

// POST /api/direction — seed code + steps + direction in, PDF blob back
export async function generateSeries(seed, steps, direction) {
  const { data } = await client.post(
    "/direction",
    { seed, steps, direction },
    { responseType: "blob" }
  );
  return data;
}

// POST /api/text — raw text in, QR back
export async function labelFromText(text) {
  const { data } = await client.post("/text", { text });
  return data.data; // { text, qrBase64 }
}

// GET /api/data — stored scan history
export async function fetchHistory() {
  const { data } = await client.get("/data");
  return data.data; // ScanResult[]
}

export function extractErrorMessage(err) {
  if (err?.response?.data instanceof Blob) {
    return "Job failed. Check the input and try again.";
  }
  return (
    err?.response?.data?.message ||
    err?.message ||
    "Something went wrong. Try again."
  );
}
