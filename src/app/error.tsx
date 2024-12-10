"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
// import { useEffect, useRef, useState } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isTimedOut, setIsTimedOut] = useState<boolean>(
    error.cause ? (error.cause as { status: number })["status"] === 429 : false
  );
  const buttonRef = useRef<HTMLButtonElement>(null);
  let errorHeading: string = "Unexpected error has occurred";
  let errorSubHead: string = "Try again or try navigatinh home";
  if (isTimedOut) {
    errorHeading = "Too many requests are being sent";
    errorSubHead = "Try again in 1 minute";
  }

  useEffect(() => {
    if (isTimedOut) {
      setTimeout(() => {
        buttonRef.current!.setAttribute("disabled", "false");
        setIsTimedOut(false);
      }, 1000 * 60);
    }
  }, [isTimedOut]);

  return (
    <main className="flex h-[80svh] flex-col items-center justify-center mt-[88px] main-max">
      <h2 className="text-center">{errorHeading}</h2>
      <p>{errorSubHead}</p>
      <div className="flex items-center mt-8 gap-4">
        <button
          disabled={isTimedOut}
          ref={buttonRef}
          className=" rounded-md bg-primary px-4 py-2 text-sm text-on-primary hover:brightness-85 transition-[brightness] "
          onClick={() => reset()}
        >
          Try again
        </button>
        <Link
          href={"/"}
          className="font-body-s text-primary hover:brightness-85 transition-[brightness]"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
