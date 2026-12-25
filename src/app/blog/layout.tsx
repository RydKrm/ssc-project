import { Suspense } from "react";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { getNavigationTree } from "@/lib/posts";

function SidebarFallback() {
  return (
    <div className="w-full shrink-0 lg:w-[292px] xl:w-[310px]" aria-hidden="true">
      <div className="hidden rounded-2xl border border-border/90 bg-surface-muted/40 p-3 lg:block">
        <div className="space-y-3">
          <div className="h-[58px] animate-pulse rounded-xl bg-surface" />
          <div className="h-[58px] animate-pulse rounded-xl bg-surface" />
          <div className="h-56 animate-pulse rounded-xl bg-surface" />
        </div>
      </div>
    </div>
  );
}

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  const subjects = getNavigationTree();

  return (
    <div className="mx-auto max-w-[1400px] px-3.5 py-5 sm:px-6 sm:py-8 lg:py-10">
      <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8 xl:gap-10">
        <Suspense fallback={<SidebarFallback />}>
          <BlogSidebar subjects={subjects} />
        </Suspense>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
