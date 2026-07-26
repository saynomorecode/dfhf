import { BarChart3, Zap, Lock, HistoryIcon } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Get sentiment analysis results in milliseconds with our optimized ML model.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Analytics',
    description: 'Track your predictions over time and visualize sentiment trends with interactive charts.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'All your data stays on your device. We process reviews locally without storing them.',
  },
  {
    icon: HistoryIcon,
    title: 'Full History',
    description: 'Access all your previous predictions and export them as JSON or CSV files.',
  },
];

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need for comprehensive sentiment analysis of IMDB reviews.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group rounded-xl border border-border bg-card p-8 hover:border-primary/50 hover:shadow-lg transition"
              >
                <div className="mb-4 inline-block p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
