export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-purple-600 p-1.5 rounded-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <span className="font-bold text-xl tracking-tight">Yfeey office suite</span>
          </div>
          <p className="text-slate-500 max-w-sm">
            Bridging the gap between education and employment through immersive digital workplace experiences.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-slate-500">
            <li><a href="#" className="hover:text-purple-500">How It Works</a></li>
            <li><a href="#" className="hover:text-purple-500">Programmes</a></li>
            <li><a href="#" className="hover:text-purple-500">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Organisation</h4>
          <ul className="space-y-2 text-slate-500">
            <li><a href="#" className="hover:text-purple-500">About Us</a></li>
            <li><a href="#" className="hover:text-purple-500">Contact</a></li>
            <li><a href="#" className="hover:text-purple-500">Careers</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 flex flex-col sm:flex-row justify-between items-center">
        <p>© 2026 Yfeey office suite. All rights reserved.</p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Privacy</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}
