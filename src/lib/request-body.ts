export type BodyReadFailure = "too-large" | "invalid";

export type BodyReadResult<T> =
  | { ok: true; value: T }
  | { ok: false; reason: BodyReadFailure };

const DEFAULT_JSON_LIMIT = 8 * 1024;

function declaredLength(request: Request): number | null {
  const raw = request.headers.get("content-length");
  if (!raw) return null;

  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

async function readBytes(
  request: Request,
  maxBytes: number,
): Promise<BodyReadResult<ArrayBuffer>> {
  const declared = declaredLength(request);
  if (declared !== null && declared > maxBytes) {
    return { ok: false, reason: "too-large" };
  }

  if (!request.body) return { ok: true, value: new ArrayBuffer(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: "too-large" };
      }

      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "invalid" };
  }

  const buffer = new ArrayBuffer(total);
  const bytes = new Uint8Array(buffer);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, value: buffer };
}

export async function readFormDataWithLimit(
  request: Request,
  maxBytes: number,
): Promise<BodyReadResult<FormData>> {
  const contentType = request.headers.get("content-type");
  if (!contentType) return { ok: false, reason: "invalid" };

  const body = await readBytes(request, maxBytes);
  if (!body.ok) return body;

  try {
    const formData = await new Response(body.value, {
      headers: { "content-type": contentType },
    }).formData();
    return { ok: true, value: formData };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}

export async function readJsonWithLimit<T>(
  request: Request,
  maxBytes: number = DEFAULT_JSON_LIMIT,
): Promise<BodyReadResult<T>> {
  const body = await readBytes(request, maxBytes);
  if (!body.ok) return body;

  try {
    const text = new TextDecoder().decode(body.value);
    return { ok: true, value: JSON.parse(text) as T };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
