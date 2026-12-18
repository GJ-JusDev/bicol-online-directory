import { Suspense } from "react";
import { BicolDirectoryApp } from "@/components/BicolDirectoryApp";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <BicolDirectoryApp />
    </Suspense>
  );
}
