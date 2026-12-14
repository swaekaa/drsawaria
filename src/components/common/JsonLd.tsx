interface JsonLdProps {
  data: Record<string, unknown> | readonly Record<string, unknown>[];
}

/**
 * Renders Schema.org JSON-LD structured data cleanly for search engines.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
