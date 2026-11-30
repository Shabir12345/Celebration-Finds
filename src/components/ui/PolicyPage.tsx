import { Breadcrumb } from "@/components/ui/Breadcrumb";

export function PolicyPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="bg-[var(--color-bg-primary)]">
      <article className="pt-32 pb-24 px-4 md:px-6 max-w-[760px] mx-auto">
        <Breadcrumb items={[{ label: title }]} />
        <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] mt-6 mb-2">{title}</h1>
        <p className="text-sm text-[var(--color-text-secondary)] mb-10">Last updated {updated}</p>
        <div className="space-y-4 text-[var(--color-text-secondary)] leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-[var(--color-text-primary)] [&_h2]:pt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:underline [&_a]:text-[var(--color-accent-emerald)]">
          {children}
        </div>
      </article>
    </div>
  );
}
