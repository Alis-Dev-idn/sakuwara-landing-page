import { PricingCard } from '@/components/molecules/PricingCard';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { pricingConfig, type DownloadCtaConfig } from '@/config';

export interface PricingSectionProps {
  onPlaceholderCta: (cta: DownloadCtaConfig) => void;
}

/**
 * Seksi Harga 3 paket Sakuwara (Gratis, Full Akses Bulanan, Full Akses Tahunan)
 * tanpa toggle siklus tagihan.
 */
export function PricingSection({ onPlaceholderCta }: PricingSectionProps) {
  return (
    <section id="harga" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pricingConfig.eyebrow}
          title={pricingConfig.title}
          subtitle={pricingConfig.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingConfig.plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              onPlaceholderCta={onPlaceholderCta}
            />
          ))}
        </div>

        {pricingConfig.footnote && (
          <p className="mt-8 text-center text-xs text-ink-muted">{pricingConfig.footnote}</p>
        )}
      </div>
    </section>
  );
}
