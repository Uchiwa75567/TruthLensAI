import { motion } from 'framer-motion';
import { ArrowRight, Fingerprint, ScanEye, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const steps = [
  {
    title: 'Upload Media',
    description: 'Drop videos, images, or audio files into the verification engine.',
    icon: Fingerprint,
  },
  {
    title: 'AI Analysis',
    description: 'Neural forensics models inspect manipulations and signal anomalies.',
    icon: ScanEye,
  },
  {
    title: 'Receive Verification Report',
    description: 'Get credibility scores, explainability, and moderation-ready packages.',
    icon: ShieldAlert,
  },
];

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-electric-blue/10 via-slate-900 to-neon-purple/10 p-8 md:p-16">
        <div className="absolute inset-0 animate-gradient bg-[linear-gradient(120deg,rgba(56,189,248,0.09),transparent,rgba(139,92,246,0.12))]" />
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-electric-blue/30 bg-electric-blue/10 px-3 py-1 text-xs uppercase tracking-wide text-electric-blue">
            AI Cybersecurity Verification
          </p>
          <h1 className="mb-4 text-4xl font-bold text-white md:text-6xl">TruthLens AI</h1>
          <p className="mb-6 text-xl text-slate-200">Real-Time Deepfake & Media Verification Platform</p>
          <p className="mb-8 max-w-2xl text-slate-300">
            Fight misinformation with forensic AI that detects manipulated content, flags high-risk media, and
            creates structured moderation reports for major social platforms.
          </p>
          <Button onClick={() => navigate('/dashboard')} className="group gap-2 px-6 py-3 text-base">
            Analyze Media
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-white">How It Works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title} className="hover-glow">
                <div className="mb-3 inline-flex rounded-lg bg-electric-blue/15 p-3">
                  <Icon className="text-electric-blue" size={22} />
                </div>
                <p className="mb-2 text-xs uppercase tracking-wide text-slate-400">Step {index + 1}</p>
                <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-slate-300">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};
