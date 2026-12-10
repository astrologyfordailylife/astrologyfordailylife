import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
  centeredOnMobile?: boolean;
}

export function Breadcrumbs({
  items,
  dark = false,
  centeredOnMobile = false,
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          centeredOnMobile ? 'justify-center lg:justify-start' : ''
        } ${dark ? 'text-alabaster/75' : 'text-slate-sage'}`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    dark ? 'text-bronze/70' : 'text-slate-sage/60'
                  }`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    dark
                      ? 'hover:text-alabaster underline-offset-4 hover:underline'
                      : 'hover:text-copper underline-offset-4 hover:underline'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-medium ${
                    dark ? 'text-alabaster' : 'text-teal-deep'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

