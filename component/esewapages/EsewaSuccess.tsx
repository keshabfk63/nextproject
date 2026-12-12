"use client";
import { useSearchParams } from "next/navigation";

export default function EsewaSucessPage() {
  const searchParams = useSearchParams();
  const paymentData = searchParams.get("data");

  return (
    <>
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="font-bold text-green-600 text-2xl">
          Payment Response Received
        </h1>
        <p>Your payment response has been received.</p>
        {paymentData ? (
          <p className="text-sm text-gray-500">
            Transaction data received sucessfully.
          </p>
        ) : (
          <p className="text-red-500">Payment information is missing.</p>
        )}
      </div>
    </>
  );
}
