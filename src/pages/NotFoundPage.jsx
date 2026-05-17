import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main id="main-content" className="pt-24 min-h-screen flex items-center justify-center bg-accent">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Home size={40} className="text-primary" />
        </div>
        <h1 className="text-6xl font-bold text-secondary mb-3">404</h1>
        <h2 className="text-2xl font-bold text-secondary mb-3">Page Not Found</h2>
        <p className="text-neutral-500 mb-8">
          Oops! This property may have been sold, or the page you're looking for doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors">
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <Link to="/properties" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
            <Search size={18} /> Browse Properties
          </Link>
        </div>
      </div>
    </main>
  );
}
