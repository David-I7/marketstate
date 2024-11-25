import GlobalMetadataSkeleton from "@/components/skeleton/GlobalMetadataSkeleton";
import GlobalMetadata from "@/layout/GlobalMetadata";
import { ReactNode, Suspense } from "react";

export default function TopLevelNavigationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="md:ml-20 h-full">
      <main className="main-container mt-32 mx-auto max-w-[1280px]">
        <Suspense fallback={<GlobalMetadataSkeleton />}>
          <GlobalMetadata />
        </Suspense>
        {children}
      </main>
    </div>
  );
}
