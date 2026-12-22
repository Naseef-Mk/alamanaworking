type SchemaMarkupProps = {
  data: Record<string, unknown>;
};

export default function SchemaMarkup({ data }: SchemaMarkupProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
