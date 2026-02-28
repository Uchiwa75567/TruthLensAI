export const ProgressBar = ({ value }: { value: number }) => (
  <div className="h-3 w-full rounded-full bg-white/10">
    <div
      className="h-full rounded-full bg-gradient-to-r from-electric-blue via-neon-purple to-electric-blue transition-all duration-300"
      style={{ width: `${value}%` }}
    />
  </div>
);
