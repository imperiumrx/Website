/** Serialise structured data without allowing a literal `</script>` break-out. */
export function jsonLdString(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
