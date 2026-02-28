export const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950/70">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between md:px-6">
      <p>© {new Date().getFullYear()} TruthLens AI. Protecting digital trust.</p>
      <div className="flex gap-4">
        <a href="#" className="hover:text-electric-blue">
          Privacy
        </a>
        <a href="#" className="hover:text-electric-blue">
          Terms
        </a>
        <a href="#" className="hover:text-electric-blue">
          Contact
        </a>
      </div>
    </div>
  </footer>
);
