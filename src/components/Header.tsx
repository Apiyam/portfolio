import { Suspense } from "react";
import { HeaderNav } from "./HeaderNav";

function HeaderFallback() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[68px] bg-transparent" />
  );
}

export function Header() {
  return (
    <Suspense fallback={<HeaderFallback />}>
      <HeaderNav />
    </Suspense>
  );
}
