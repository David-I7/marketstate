import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-content-center">
      <h1 className="text-center ">Coin Access Restricted</h1>
      <p className="mb-4 text-center">Search for a coin in the top 250</p>
      <Link className="text-primary font-medium text-center" href="/">
        Return Home
      </Link>
    </div>
  );
}
