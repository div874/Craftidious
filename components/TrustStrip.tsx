import { Gift, HeartHandshake, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Sparkles,
    title: 'Authentic Handcrafted Pieces',
    subtitle: 'Finished with care by skilled hands',
  },
  {
    icon: Gift,
    title: 'Thoughtful Personalization',
    subtitle: 'Custom colours, motifs & gifting hampers',
  },
  {
    icon: HeartHandshake,
    title: 'Made for Life’s Celebrations',
    subtitle: 'Weddings, engagements, baby showers & festivals',
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Craftidious promise"
      className="bg-terracotta text-canvas border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {pillars.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex items-center justify-center md:justify-start gap-4 text-left"
          >
            <div className="w-11 h-11 rounded-full border border-canvas/35 flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-serif text-base sm:text-lg text-white leading-snug">
                {title}
              </h3>
              <p className="text-xs text-canvas/85 mt-0.5">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
