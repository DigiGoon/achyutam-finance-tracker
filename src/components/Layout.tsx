import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pb-20 md:pb-0 md:ml-64">
        <div className="p-4 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}