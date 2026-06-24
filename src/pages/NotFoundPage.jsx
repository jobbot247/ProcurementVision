import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[900px] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-semibold text-slate-900">404</h1>
      <p className="mt-4 text-xl text-slate-600">This page does not exist.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-white">
        Go home
      </Link>
    </div>
  );
}
