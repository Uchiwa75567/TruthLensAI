import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const NotFoundPage = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <h1 className="text-5xl font-bold text-white">404</h1>
    <p className="text-slate-300">The requested page could not be found.</p>
    <Link to="/">
      <Button>Back to Home</Button>
    </Link>
  </div>
);
