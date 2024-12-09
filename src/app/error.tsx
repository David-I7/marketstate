"use client";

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
  let errorSubHead: string = "Please try again";
  if (isTimedOut) {
    errorHeading = "Too many requests";
    errorSubHead = "Please try again in 1 minute";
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
      <button
        disabled={isTimedOut}
        ref={buttonRef}
        className="mt-8 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={() => reset()}
      >
        Try again
      </button>
    </main>
  );
}
