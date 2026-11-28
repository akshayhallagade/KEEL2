type PlaceholderPageProps = { title: string; description: string };

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="m-0 text-page-title font-semibold">{title}</h1>
      <section className="rounded-card border border-line bg-surface p-6">
        <p className="m-0 text-muted">{description}</p>
      </section>
    </div>
  );
}
