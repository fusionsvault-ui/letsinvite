import React, { useState, useEffect } from 'react';
import { MessageCircle, Home } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { FeaturedTemplates } from './components/home/FeaturedTemplates';
import { CategoryShowcase } from './components/home/CategoryShowcase';
import { HowItWorks } from './components/home/HowItWorks';
import { CustomDesignSection } from './components/home/CustomDesignSection';
import { PricingSection } from './components/home/PricingSection';
import { PakistanSeoSection } from './components/home/PakistanSeoSection';
import { TemplateGallery } from './components/gallery/TemplateGallery';
import { PhonePreview } from './components/invitation/PhonePreview';
import { InvitationEditor } from './components/editor/InvitationEditor';
import { PricingPage } from './components/pricing/PricingPage';
import { SavedInvitations } from './components/invitation/SavedInvitations';
import { InvitationExperience } from './components/invitation/InvitationExperience';

import { TEMPLATES, getTemplateById } from './data/templates';
import { BENCHMARK_INVITATION, SAMPLE_INVITATIONS } from './data/sampleInvitations';
import { InvitationData, InvitationTemplate } from './types';
import { getCurrentDraft, getSavedInvitations } from './utils/storage';
import {
  resolveTemplateIdFromPath,
  resolvePageRouteFromPath,
  getSeoPathForPage,
  getStudioWhatsAppUrl,
  STUDIO_WHATSAPP_DISPLAY,
} from './utils/share';
import { applyPageSeo } from './utils/seo';

export default function App() {
  const resolveInitialRouteState = () => {
    const fallbackInvite =
      SAMPLE_INVITATIONS.find((s) => s.id === 'demo-maroon-daniyal-maham') ||
      SAMPLE_INVITATIONS.find((s) => s.id === 'demo-daniyal-maham') ||
      BENCHMARK_INVITATION;
    const fallbackTemplate =
      getTemplateById('maroon-moonlight-heirloom') || getTemplateById(fallbackInvite.templateId);

    if (typeof window === 'undefined') {
      return { page: 'home', invitation: fallbackInvite, template: fallbackTemplate };
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get('page');
      const templateParam = params.get('template');
      const inviteIdParam = params.get('i') || params.get('id');
      const slugTemplateId = resolveTemplateIdFromPath(window.location.pathname);
      const resolvedTemplateId = slugTemplateId || templateParam;

      let resolvedTemplate = fallbackTemplate;
      let resolvedInvitation = fallbackInvite;

      if (resolvedTemplateId) {
        resolvedTemplate = getTemplateById(resolvedTemplateId);
        const matchingSample = SAMPLE_INVITATIONS.find((s) => s.templateId === resolvedTemplateId);
        resolvedInvitation = matchingSample
          ? { ...matchingSample }
          : { ...fallbackInvite, templateId: resolvedTemplateId };
      }

      if (inviteIdParam) {
        const allSaved = getSavedInvitations();
        const foundInvite =
          allSaved.find((i) => i.id === inviteIdParam) ||
          SAMPLE_INVITATIONS.find((i) => i.id === inviteIdParam);
        if (foundInvite) {
          resolvedInvitation = foundInvite;
          resolvedTemplate = getTemplateById(foundInvite.templateId);
        }
      }

      const pageRoute = resolvePageRouteFromPath(window.location.pathname);

      if (slugTemplateId || pageParam === 'invite') {
        return {
          page: 'invite',
          category: 'All',
          scrollToId: undefined,
          invitation: resolvedInvitation,
          template: resolvedTemplate,
        };
      }
      if (pageRoute) {
        return {
          page: pageRoute.page,
          category: pageRoute.category || 'All',
          scrollToId: pageRoute.scrollToId,
          invitation: resolvedInvitation,
          template: resolvedTemplate,
        };
      }
      if (pageParam) {
        return {
          page: pageParam,
          category: 'All',
          scrollToId: undefined,
          invitation: resolvedInvitation,
          template: resolvedTemplate,
        };
      }

      const savedDraft = getCurrentDraft();
      if (savedDraft) {
        return {
          page: 'home',
          category: 'All',
          scrollToId: undefined,
          invitation: savedDraft,
          template: getTemplateById(savedDraft.templateId),
        };
      }
    } catch (e) {
      console.warn('Initial route parse error', e);
    }

    return {
      page: 'home',
      category: 'All',
      scrollToId: undefined,
      invitation: fallbackInvite,
      template: fallbackTemplate,
    };
  };

  const initialRoute = resolveInitialRouteState();

  const [currentPage, setCurrentPage] = useState<string>(initialRoute.page);
  const [categoryFilter, setCategoryFilter] = useState<string>(initialRoute.category || 'All');
  const [currentInvitation, setCurrentInvitation] = useState<InvitationData>(initialRoute.invitation);
  const [selectedTemplate, setSelectedTemplate] = useState<InvitationTemplate>(initialRoute.template);

  // Scroll to target section if landing on an anchor SEO path (e.g. /custom-wedding-invitation-design-pakistan)
  useEffect(() => {
    if (!initialRoute.scrollToId || typeof document === 'undefined') return;
    const timer = window.setTimeout(() => {
      document.getElementById(initialRoute.scrollToId!)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [initialRoute.scrollToId]);

  // Sync on browser back/forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const pageParam = params.get('page');
        const templateParam = params.get('template');
        const inviteIdParam = params.get('i') || params.get('id');
        const slugTemplateId = resolveTemplateIdFromPath(window.location.pathname);

        const resolvedTemplateId = slugTemplateId || templateParam;

        if (resolvedTemplateId) {
          const found = getTemplateById(resolvedTemplateId);
          setSelectedTemplate(found);
          const matchingSample = SAMPLE_INVITATIONS.find((s) => s.templateId === resolvedTemplateId);
          if (matchingSample) {
            setCurrentInvitation(matchingSample);
          } else {
            setCurrentInvitation((prev) => ({ ...prev, templateId: resolvedTemplateId }));
          }
        }

        if (inviteIdParam) {
          const allSaved = getSavedInvitations();
          const foundInvite =
            allSaved.find((i) => i.id === inviteIdParam) ||
            SAMPLE_INVITATIONS.find((i) => i.id === inviteIdParam);
          if (foundInvite) {
            setCurrentInvitation(foundInvite);
            setSelectedTemplate(getTemplateById(foundInvite.templateId));
          }
        }

        const pageRoute = resolvePageRouteFromPath(window.location.pathname);

        if (slugTemplateId || pageParam === 'invite') {
          setCurrentPage('invite');
        } else if (pageRoute) {
          setCurrentPage(pageRoute.page);
          if (pageRoute.category) {
            setCategoryFilter(pageRoute.category);
          }
        } else if (pageParam) {
          setCurrentPage(pageParam);
        } else {
          setCurrentPage('home');
        }
      } catch (e) {
        console.warn('URL parsing error', e);
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Update dynamic SEO meta title, description, OpenGraph, and canonical URL on route changes
  useEffect(() => {
    applyPageSeo(currentPage, categoryFilter, selectedTemplate, currentInvitation);
  }, [currentPage, categoryFilter, selectedTemplate, currentInvitation]);

  // Track page and invitation template views across SPA transitions
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as Window & {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
    };
    const pagePath = `${window.location.pathname}${window.location.search}`;
    const pageTitle =
      currentPage === 'invite' || currentPage === 'preview'
        ? `${selectedTemplate.title} | Let's Invite`
        : `${document.title}`;

    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
      page_view_section: currentPage,
      template_id:
        currentPage === 'invite' || currentPage === 'preview' ? selectedTemplate.id : undefined,
      page_title: pageTitle,
    });

    if (typeof win.gtag === 'function') {
      win.gtag('event', 'page_view', {
        page_path: pagePath,
        page_title: pageTitle,
        page_section: currentPage,
      });
    }
  }, [currentPage, selectedTemplate.id, selectedTemplate.title]);

  const resetInvitePathIfNeeded = () => {
    if (window.location.pathname !== '/' || window.location.search) {
      window.history.replaceState({}, '', '/');
    }
  };

  const handleNavigate = (page: string, category?: string) => {
    if (page === 'firefly-demo') {
      const maroon = TEMPLATES.find((t) => t.id === 'maroon-moonlight-heirloom');
      if (maroon) {
        handleSelectTemplateForPreview(maroon);
        return;
      }
    }

    const nextCategory = category || (page === 'gallery' ? 'All' : categoryFilter);
    const targetPath = getSeoPathForPage(page, nextCategory);
    if (window.location.pathname !== targetPath || window.location.search) {
      window.history.pushState({}, '', targetPath);
    }

    setCurrentPage(page);
    if (category) {
      setCategoryFilter(category);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTemplateForPreview = (tmpl: InvitationTemplate) => {
    resetInvitePathIfNeeded();
    setSelectedTemplate(tmpl);
    const matchingSample = SAMPLE_INVITATIONS.find((s) => s.templateId === tmpl.id);
    const previewData: InvitationData = matchingSample
      ? { ...matchingSample }
      : {
          ...currentInvitation,
          templateId: tmpl.id,
          eventTitle:
            tmpl.category === 'Classic'
              ? 'Festive Mehendi & Nikah Celebration'
              : tmpl.category === 'Royal'
              ? 'Royal Wedding Ceremony & Banquet'
              : 'Wedding Reception & Celebration',
        };
    setCurrentInvitation(previewData);
    setCurrentPage('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditSaved = (inv: InvitationData) => {
    resetInvitePathIfNeeded();
    setCurrentInvitation(inv);
    setSelectedTemplate(getTemplateById(inv.templateId));
    setCurrentPage('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const floatingWhatsappUrl = getStudioWhatsAppUrl(
    "Salam! I'm visiting Let's Invite and want to ask about customizing an invitation."
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#392922] font-lora">
      {/* Top Navigation Bar - Hidden on pure guest invite and full-screen preview view */}
      {currentPage !== 'invite' && currentPage !== 'preview' && (
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      )}

      {/* Main Content Router */}
      <main className="flex-1">
        {/* PAGE 1: HOME */}
        {currentPage === 'home' && (
          <>
            <Hero
              onExplore={() => handleNavigate('gallery', 'All')}
              onViewDemo={() => {
                const maroon = TEMPLATES.find((t) => t.id === 'maroon-moonlight-heirloom');
                handleSelectTemplateForPreview(maroon || TEMPLATES[0]);
              }}
              onSelectTemplate={handleSelectTemplateForPreview}
            />

            <FeaturedTemplates
              onSelectTemplate={handleSelectTemplateForPreview}
              onViewAll={() => handleNavigate('gallery', 'All')}
            />

            <CategoryShowcase
              onSelectCategory={(cat) => handleNavigate('gallery', cat)}
            />

            <CustomDesignSection />

            <HowItWorks />

            <PricingSection />

            <PakistanSeoSection />
          </>
        )}

        {/* PAGE 2: TEMPLATE GALLERY */}
        {currentPage === 'gallery' && (
          <TemplateGallery
            initialCategory={categoryFilter}
            onSelectTemplate={handleSelectTemplateForPreview}
          />
        )}

        {/* PAGE 3: PHONE PREVIEW */}
        {currentPage === 'preview' && (
          <PhonePreview
            invitation={currentInvitation}
            template={selectedTemplate}
            onBack={() => handleNavigate('gallery', selectedTemplate.category)}
          />
        )}

        {/* PAGE 4: INVITATION EDITOR */}
        {currentPage === 'editor' && (
          <InvitationEditor
            initialInvitation={currentInvitation}
            onPreviewInvitation={(inv) => {
              setCurrentInvitation(inv);
              setSelectedTemplate(getTemplateById(inv.templateId));
              setCurrentPage('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* PAGE 5: PRICING */}
        {currentPage === 'pricing' && (
          <PricingPage
            onSelectPlan={() => {
              handleNavigate('pricing');
            }}
          />
        )}

        {/* PAGE 6: SAVED INVITATIONS & RSVPS */}
        {currentPage === 'saved' && (
          <SavedInvitations
            onPreview={(inv) => {
              setCurrentInvitation(inv);
              setSelectedTemplate(getTemplateById(inv.templateId));
              setCurrentPage('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onEdit={handleEditSaved}
            onCreateNew={() => handleNavigate('editor')}
          />
        )}

        {/* SPECIAL ROUTE: DIRECT GUEST INVITATION PAGE */}
        {currentPage === 'invite' && (
          <div
            className="relative w-full min-h-screen"
            style={{
              backgroundColor: selectedTemplate.themeColors.background || '#15100e',
            }}
          >
            {/* Floating Home button so guests on direct invite links can visit the main site */}
            <button
              onClick={() => handleNavigate('home')}
              type="button"
              aria-label="Go to Let's Invite Homepage"
              className="fixed top-4 left-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/70 hover:bg-black/90 text-[#FFF6E5] hover:text-white text-xs font-semibold shadow-xl backdrop-blur-md border border-white/25 transition-all cursor-pointer active:scale-95"
            >
              <Home className="w-3.5 h-3.5 text-[#E8C98B]" />
              <span>Home</span>
            </button>

            <InvitationExperience
              invitation={currentInvitation}
              template={selectedTemplate}
              isStandalone={true}
              onUseTemplate={() => {}}
            />
          </div>
        )}
      </main>

      {/* Footer - Hidden on pure guest invite and full-screen preview view */}
      {currentPage !== 'invite' && currentPage !== 'preview' && (
        <Footer onNavigate={handleNavigate} />
      )}

      {/* Persistent Floating WhatsApp Chat Button (0321-2969353) across website pages */}
      {currentPage !== 'invite' && currentPage !== 'preview' && (
        <a
          href={floatingWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp (${STUDIO_WHATSAPP_DISPLAY})`}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-xs sm:text-sm shadow-2xl border border-white/25 transition-all hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>WhatsApp Chat</span>
        </a>
      )}
    </div>
  );
}
