import EsewaSucessPage from "@/component/esewapages/EsewaSuccess";
import { Suspense } from "react";

export default function SuccessPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="p-8 text-center">Loading payment details...</div>
        }
      >
        <EsewaSucessPage />
      </Suspense>
    </>
  );
}
