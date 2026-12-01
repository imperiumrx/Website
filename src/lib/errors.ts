/**
 * Return a short, non-sensitive descriptor for an unknown error.
 *
 * Route handlers log this instead of raw error messages, because filesystem
 * and parser errors can contain submission identifiers or original filenames.
 */
export function errorCode(error: unknown): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === "string" || typeof code === "number") return String(code);
  }

  if (error instanceof Error) return error.name;

  return "UNKNOWN";
}
