import Link from "next/link";

interface SectionProps {
  title: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, href, children, className = "" }: SectionProps) {
  return (
    <section className={`card p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {href && (
          <Link href={href} className="text-xs font-medium text-brand hover:underline">
            Xem tất cả →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
