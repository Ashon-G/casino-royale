import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex items-center justify-center min-h-[calc(100vh-88px-28px)]">
        <div className="text-center space-y-6 px-4">
          <h1 className="text-6xl md:text-8xl font-oswald font-bold text-rusty-gold">404</h1>
          <h2 className="text-2xl md:text-3xl font-oswald font-semibold text-white uppercase">
            Page Not Found
          </h2>
          <p className="text-rusty-text-tertiary text-lg max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-rusty-gold text-rusty-dark font-oswald font-semibold uppercase rounded-sm hover:bg-rusty-gold/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </Layout>
  );
}
