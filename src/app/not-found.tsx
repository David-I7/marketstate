import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-content-center">
      <h1 className="mb-4">Page Not Found</h1>
      <Link
        prefetch={false}
        className="text-primary font-medium text-center"
        href="/"
      >
        Return Home
      </Link>
    </div>
  );
}
