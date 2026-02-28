import { AlertCircle, Eye, Scale, Shield } from 'lucide-react';
import { Card } from '../components/ui/Card';

const points = [
  {
    title: 'AI confidence limitations',
    description: 'Scores represent probabilistic confidence and can vary with media quality, compression, and context.',
    icon: AlertCircle,
  },
  {
    title: 'Risk of false positives',
    description: 'TruthLens AI can incorrectly flag benign content. Human review should validate high-impact decisions.',
    icon: Scale,
  },
  {
    title: 'Transparency policy',
    description: 'Each result exposes explainability signals, confidence metrics, and traceable verification metadata.',
    icon: Eye,
  },
  {
    title: 'Responsible AI usage',
    description: 'Use reports for moderation support, not as a legal verdict. Bias checks and governance are continuous.',
    icon: Shield,
  },
];

export const EthicsPage = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-semibold text-white">Ethics & Governance</h1>
    <p className="max-w-3xl text-slate-300">
      TruthLens AI is designed for responsible moderation operations. Our systems prioritize transparency, human oversight,
      and cautious interpretation of automated findings.
    </p>

    <div className="grid gap-4 md:grid-cols-2">
      {points.map((point) => {
        const Icon = point.icon;

        return (
          <Card key={point.title} className="hover-glow">
            <div className="mb-3 inline-flex rounded-lg bg-neon-purple/20 p-3">
              <Icon className="text-neon-purple" size={20} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">{point.title}</h3>
            <p className="text-sm text-slate-300">{point.description}</p>
          </Card>
        );
      })}
    </div>
  </div>
);
