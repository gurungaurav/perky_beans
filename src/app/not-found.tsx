import Link from "next/link";
import { Ban, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="flex flex-col items-center">
        <Ban className="w-20 h-20 text-red-400 mb-6" />
        <h1 className="text-5xl font-extrabold text-gray-900 mb-2 text-center">
          404 - Page Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
          Sorry, the page you’re looking for doesn’t exist or may have been
          moved.
          <br />
          Please check the URL or return to the homepage.
        </p>
        <div className="flex gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-green-700 text-white rounded-lg font-semibold hover:bg-green-800 transition"
          >
            <Home className="w-5 h-5 mr-2" />
            Go to Home
          </Link>
          {/* <Link
            href="/blogs"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Link> */}
        </div>
      </div>
    </div>
  );
}
