import React, { useState, useEffect } from 'react';
import { Eye, Music, MessageCircle } from 'lucide-react';
import { TEMPLATES } from '../../data/templates';
import { InvitationTemplate } from '../../types';
import { getStudioWhatsAppUrl } from '../../utils/share';

interface TemplateGalleryProps {
  initialCategory?: string;
  onSelectTemplate: (template: InvitationTemplate) => void;
  className?: string;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  initialCategory = 'All',
  onSelectTemplate,
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = ['All', 'Royal', 'Premium', 'Classic'];

  const filteredTemplates = TEMPLATES.filter((template) => {
    const matchesCategory =
      selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`w-full max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 ${className}`}>
      {/* Gallery Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="font-jost text-[11px] uppercase tracking-[0.22em] font-semibold text-[#581825]">
          Signature Invitations
        </span>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#281914] mt-1.5">
          Browse Digital Invitation Templates
        </h2>
        <p className="font-lora text-xs sm:text-sm text-[#614b40] mt-2 leading-relaxed">
          Explore our complete collection of {TEMPLATES.length} animated designs. Preview any design live
          or tap Customize to chat directly on WhatsApp.
        </p>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#ebd8cc]">
        {/* Category Segmented Buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-[#eee3d8] rounded-2xl w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-[#381018] shadow-xs'
                  : 'text-[#695347] hover:text-[#392922]'
              }`}
            >
              {cat === 'All' ? 'All Collections' : `${cat}`}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search maroon, ginkgo, milad..."
            className="w-full px-4 py-2 text-xs rounded-xl border border-[#d8c3b4] bg-white text-[#392922] font-lora focus:outline-hidden focus:ring-2 focus:ring-[#381018]/30"
          />
        </div>
      </div>

      {/* Grid of Templates */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#ebd8cc]">
          <p className="font-playfair text-lg text-[#392922] font-bold">No designs found</p>
          <p className="font-lora text-xs text-[#695347] mt-1">
            Try selecting another category or clear your search term.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            type="button"
            className="mt-4 px-4 py-2 rounded-xl bg-[#381018] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => {
            const customizeUrl = getStudioWhatsAppUrl(
              `Salam! I'd like to customize the "${template.title}" invitation design on Let's Invite.`
            );

            return (
              <div
                key={template.id}
                className="group relative rounded-2xl overflow-hidden bg-white border border-[#e6d7ca] shadow-xs hover:shadow-xl hover:border-[#381018]/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Media Thumbnail Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241a16]">
                  <img
                    src={template.thumbnailPath}
                    alt={template.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        '/assets/aistudio/letsinvite_sample_1.png';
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

                {/* Card Footer: Metadata and actions */}
                <div className="p-5 flex flex-col justify-between flex-1 bg-white">
                  <div className="mb-4">
                    <p className="font-lora text-xs text-[#614b40] line-clamp-2 leading-relaxed mb-3">
                      {template.description}
                    </p>

                    {template.audioPath ? (
                      <p className="text-[11px] text-[#8c7467] font-lora flex items-center gap-1.5">
                        <Music className="w-3 h-3 text-[#381018] shrink-0" />
                        <span className="font-medium text-[#4a352a] truncate">{template.suggestedMusic}</span>
                      </p>
                    ) : (
                      <p className="text-[11px] text-[#a08a7e] font-lora italic">
                        Visual reveal (Audio muted)
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 pt-3 border-t border-[#f2e6dc]">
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
      )}

      {/* Bespoke Custom Design Banner */}
      <div className="mt-14 rounded-2xl bg-[#2b0c13] text-[#FFF6E5] p-6 sm:p-8 border border-[#4a1c27] flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="text-center md:text-left max-w-2xl">
          <span className="font-jost text-[10px] uppercase tracking-[0.22em] text-[#E8C98B] font-semibold block">
            Bespoke Custom Design
          </span>
          <h3 className="font-playfair text-xl sm:text-2xl font-bold mt-1">
            Want a Custom Design From Your Own Inspiration?
          </h3>
          <p className="font-lora text-xs sm:text-sm text-[#e8d6c7] mt-1.5 leading-relaxed">
            We can create any custom design as per your requirements—or share your reference or
            design inspiration with us on WhatsApp and we will craft a bespoke animated invitation
            to match it.
          </p>
        </div>
        <a
          href={getStudioWhatsAppUrl(
            "Salam! I'd like to share my design inspiration and get a custom invitation created on Let's Invite."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8C98B] hover:bg-[#f1d8a3] text-[#281014] font-playfair font-bold text-xs sm:text-sm shadow-sm transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Design Inspiration</span>
        </a>
      </div>
    </div>
  );
};
