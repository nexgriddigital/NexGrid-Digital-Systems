import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ConsultationEstimate, ContactFormData, ProjectCategory } from './types';
import { SERVICE_TO_PROJECT_CATEGORY } from './data/agencyData';
import { getAdminSession, AdminUser } from './services/authService';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionNavDots } from './components/SectionNavDots';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { OurWorkSection } from './components/OurWorkSection';
import { HowItWorks } from './components/HowItWorks';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { TelegramSettingsModal } from './components/TelegramSettingsModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminCMSModal } from './components/AdminCMSModal';

const DEFAULT_CONSULTATION_ESTIMATE: ConsultationEstimate = {
  projectType: 'Business & Marketing Website',
  scopeLevel: 'Standard (6–12 pages)',
  estimatedPrice: 'ETB 52,000',
  estimatedWeeks: '~4 wks',
  addonsList: ['Easy Content Editor (CMS)', 'Google SEO & Local Search Setup'],
  inclusions: [
    '100% full code & account ownership',
    'Sub-second page load optimization',
    'Responsive testing on phones & laptops',
    '30-day post-launch warranty & training',
  ],
};

/** Root application shell coordinating section navigation, loading intro, estimator state, and studio modals. */
export default function App() {
  const [isLoadingScreenVisible, setIsLoadingScreenVisible] = useState(true);
  const [selectedEstimatorCategory, setSelectedEstimatorCategory] = useState<ProjectCategory>('marketing');
  const [contactPrefill, setContactPrefill] = useState<Partial<ContactFormData>>({});
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isTelegramSettingsOpen, setIsTelegramSettingsOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(getAdminSession);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminCMSOpen, setIsAdminCMSOpen] = useState(false);
  const [consultationEstimate, setConsultationEstimate] = useState<ConsultationEstimate>(
    DEFAULT_CONSULTATION_ESTIMATE
  );

  // Enforce the brushed-metal dark surface palette on the document root
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.className =
      'bg-[#141619] text-[#F5F6F7] antialiased selection:bg-[#FFFFFF] selection:text-[#141619]';
  }, []);

  // Hidden owner shortcut: Alt + Shift + T or #admin-telegram opens Telegram Bot settings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setIsTelegramSettingsOpen((prev) => !prev);
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#admin-telegram') {
        setIsTelegramSettingsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);
    if (window.location.hash === '#admin-telegram') {
      setIsTelegramSettingsOpen(true);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Sync authenticated admin session state when modified via storage helpers
  useEffect(() => {
    const handleAuthChange = (e: CustomEvent<AdminUser | null>) => {
      setAdminUser(e.detail);
    };
    window.addEventListener('nexgrid_auth_change', handleAuthChange as EventListener);
    return () => {
      window.removeEventListener('nexgrid_auth_change', handleAuthChange as EventListener);
    };
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoadingScreenVisible(false);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForEstimate = (serviceId: string) => {
    const mappedCategory = SERVICE_TO_PROJECT_CATEGORY[serviceId];
    if (mappedCategory) {
      setSelectedEstimatorCategory(mappedCategory);
    }
    scrollToSection('estimator');
  };

  const handleOpenConsultationWithEstimate = (estimate: ConsultationEstimate) => {
    setConsultationEstimate(estimate);
    setIsConsultationModalOpen(true);
  };

  const handleApplyEstimateToContact = (data: {
    projectType: string;
    estimatedBudget: string;
    targetTimeline: string;
    scopeSummary: string;
  }) => {
    setContactPrefill((prev) => ({
      ...prev,
      projectType: data.projectType,
      estimatedBudget: data.estimatedBudget,
      targetTimeline: data.targetTimeline,
      projectScopeNotes: data.scopeSummary,
    }));
    scrollToSection('contact');
  };

  const handleOpenAdminAuth = () => {
    if (adminUser) {
      setIsAdminCMSOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoadingScreenVisible && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      <div className="min-h-screen bg-[#141619] text-[#F5F6F7]">
        <ScrollProgressBar />
        <SectionNavDots />

        <Navbar onOpenContact={() => scrollToSection('contact')} />

        <main>
          <Hero
            onOpenEstimator={() => scrollToSection('estimator')}
            onOpenContact={() => scrollToSection('contact')}
          />

          <CapabilitiesBento onSelectServiceForEstimate={handleSelectServiceForEstimate} />

          <OurWorkSection
            onOpenContactWithProject={(projectName) => {
              setContactPrefill((prev) => ({
                ...prev,
                projectScopeNotes: `I saw your work on "${projectName}" and would like to build a similar high-performance solution for my business.`,
              }));
              scrollToSection('contact');
            }}
          />

          <HowItWorks />

          <ProjectEstimator
            preselectedType={selectedEstimatorCategory}
            onOpenConsultationModal={handleOpenConsultationWithEstimate}
            onApplyEstimateToContact={handleApplyEstimateToContact}
          />

          <ComparisonMatrix />

          <FaqSection />

          <ContactSection initialData={contactPrefill} />
        </main>

        <Footer
          onOpenAdminLogin={handleOpenAdminAuth}
          isAdminLoggedIn={Boolean(adminUser)}
        />

        <AdminLoginModal
          isOpen={isAdminLoginOpen}
          onClose={() => setIsAdminLoginOpen(false)}
          onLoginSuccess={(user) => {
            setAdminUser(user);
            setIsAdminLoginOpen(false);
            setIsAdminCMSOpen(true);
          }}
        />

        {adminUser && (
          <AdminCMSModal
            isOpen={isAdminCMSOpen}
            onClose={() => setIsAdminCMSOpen(false)}
            user={adminUser}
            onLogout={() => {
              setAdminUser(null);
              setIsAdminCMSOpen(false);
            }}
          />
        )}

        <ConsultationModal
          isOpen={isConsultationModalOpen}
          onClose={() => setIsConsultationModalOpen(false)}
          estimate={consultationEstimate}
        />

        <TelegramSettingsModal
          isOpen={isTelegramSettingsOpen}
          onClose={() => {
            setIsTelegramSettingsOpen(false);
            if (window.location.hash === '#admin-telegram') {
              history.replaceState(null, '', window.location.pathname + window.location.search);
            }
          }}
        />
      </div>
    </MotionConfig>
  );
}
