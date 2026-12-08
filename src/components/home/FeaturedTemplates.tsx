import React from 'react';
import { ArrowRight, Eye, MessageCircle } from 'lucide-react';
import { TEMPLATES } from '../../data/templates';
import { InvitationTemplate } from '../../types';
import { getStudioWhatsAppUrl } from '../../utils/share';

interface FeaturedTemplatesProps {
  onSelectTemplate: (template: InvitationTemplate) => void;
  onViewAll: () => void;
  className?: string;
}

export const FeaturedTemplates: React.FC<FeaturedTemplatesProps> = ({
  onSelectTemplate,
  onViewAll,
  className = '',
}) => {
  // Prioritize Maroon Velvet and Sage Ginkgo ("gecko") collections at the top of the Home gallery
  const maroonTemplate = TEMPLATES.find((t) => t.id === 'maroon-moonlight-heirloom');
  const ginkgoSilkTemplate = TEMPLATES.find((t) => t.id === 'ginkgo-silk-veil');
  const ginkgoOrganzaTemplate = TEMPLATES.find((t) => t.id === 'ginkgo-organza-ribbon');
  const midnightTemplate = TEMPLATES.find((t) => t.id === 'midnight-moonlight-heirloom');
  const miladTemplate = TEMPLATES.find((t) => t.id === 'mehfil-e-milad');
  const mehendiBackdrop = TEMPLATES.find((t) => t.id === 'luxury-mehendi-backdrop');
  const fireflyTemplate = TEMPLATES.find((t) => t.id === 'firefly-classic-pearl');
  const regalMehendi = TEMPLATES.find((t) => t.id === 'regal-emerald-gold-mehndi');
  const burgundyTemplate = TEMPLATES.find((t) => t.id === 'burgundy-velvet-royal');

  const featured = [
    maroonTemplate,
    ginkgoSilkTemplate,
    ginkgoOrganzaTemplate,
    midnightTemplate,
    miladTemplate,
    mehendiBackdrop,
    fireflyTemplate,
    regalMehendi,
    burgundyTemplate,
  ].filter(Boolean) as InvitationTemplate[];

  return (
    <section className={`py-16 sm:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#c49b4c]" />
            <span className="font-jost text-[11px] uppercase tracking-[0.22em] font-semibold text-[#581825]">
              Signature Collection
            </span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#281914] mt-2">
            Maroon Velvet, Ginkgo &amp; Heirloom Invitations
          </h2>
          <p className="font-lora text-xs sm:text-sm text-[#614b40] mt-1.5 max-w-xl leading-relaxed">
            Preview any animated invitation in full motion or customize directly via WhatsApp.
          </p>
        </div>

        <a
          href="/digital-wedding-invitations-pakistan"
          onClick={(e) => {
            e.preventDefault();
            onViewAll();
          }}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#381018] hover:text-[#6c3b2b] transition-colors cursor-pointer"
        >
          <span>View All {TEMPLATES.length} Templates</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {featured.map((template) => {
          const customizeUrl = getStudioWhatsAppUrl(
            `Salam! I'd like to customize the "${template.title}" invitation design on Let's Invite.`
          );

          return (
            <div
              key={template.id}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#e6d7ca] shadow-xs hover:shadow-xl hover:border-[#381018]/30 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Clean Media Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241a16]">
                <img
                  src={template.thumbnailPath}
                  alt={template.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/aistudio/letsinvite_sample_1.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <div className="absolute bottom-3.5 inset-x-4 z-10 text-white">
                  <span className="font-jost text-[10px] uppercase tracking-[0.2em] text-[#E8C98B] block">
                    {template.category}
                  </span>
                  <h3 className="font-playfair text-lg sm:text-xl font-bold drop-shadow-md mt-0.5">
                    {template.title}
                  </h3>
                </div>
              </div>

              {/* Clean Body & Actions */}
              <div className="p-5 bg-white flex-1 flex flex-col justify-between gap-4">
                <p className="font-lora text-xs text-[#614b40] line-clamp-2 leading-relaxed">
                  {template.description}
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => onSelectTemplate(template)}
                    type="button"
                    className="flex-1 py-2.5 px-3 rounded-xl border border-[#d8c3b4] hover:bg-[#faf4ee] text-[#381018] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={customizeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#381018] hover:bg-[#4e1823] text-[#FFF6E5] text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#E8C98B]" />
                    <span>Customize</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
