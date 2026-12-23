import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import LoadingScreen from '../components/common/LoadingScreen';
import FloatingNav from '../components/layout/FloatingNav';
import HeroSection from '../components/hero/HeroSection';
import WorkSection from '../components/sections/WorkSection';
import ProjectShowcase from '../components/sections/ProjectShowcase';
import InsightsSection from '../components/sections/InsightsSection';
import AboutSection from '../components/sections/AboutSection';
import KnowHowSection from '../components/sections/KnowHowSection';
import OngoingSection from '../components/sections/OngoingSection';
import WorkstationsSection from '../components/sections/WorkstationsSection';
import ContactSection from '../components/sections/ContactSection';
import {
  ThankYouSection,
  PortfolioFooter,
} from '../components/sections/ThankYouAndFooter';
import CookieAndPolicyModals from '../components/sections/CookieAndPolicyModals';

export default function PortfolioPage() {
  const { content } = usePortfolio();
  const { siteSettings } = content;
  const sections = siteSettings.sectionsEnabled || {};
  const scrollReveals = siteSettings.animations?.scrollReveals !== false;

  return (
    <>
      <LoadingScreen
        enabled={siteSettings.animations?.loadingScreen !== false}
        brandShort={siteSettings.brandShort}
        fullName={siteSettings.fullName}
      />

      <FloatingNav
        navigation={siteSettings.navigation}
        brandShort={siteSettings.brandShort}
      />

      <main>
        <HeroSection hero={content.hero} siteSettings={siteSettings} />

        {sections.work !== false && (
          <WorkSection workAreas={content.workAreas} scrollReveals={scrollReveals} />
        )}

        {sections.projects !== false && (
          <ProjectShowcase projects={content.projects} scrollReveals={scrollReveals} />
        )}

        {sections.insights !== false && (
          <InsightsSection insights={content.insights} scrollReveals={scrollReveals} />
        )}

        {sections.about !== false && (
          <AboutSection
            about={content.about}
            siteSettings={siteSettings}
            scrollReveals={scrollReveals}
          />
        )}

        {sections.knowHow !== false && (
          <KnowHowSection knowHow={content.knowHow} scrollReveals={scrollReveals} />
        )}

        {sections.ongoing !== false && (
          <OngoingSection
            ongoingProjects={content.ongoingProjects}
            scrollReveals={scrollReveals}
          />
        )}

        {sections.workstations !== false && (
          <WorkstationsSection
            workstations={content.workstations}
            scrollReveals={scrollReveals}
          />
        )}

        {sections.contact !== false && (
          <ContactSection contact={content.contact} siteSettings={siteSettings} />
        )}

        <ThankYouSection enabled={sections.thankYou !== false} />
      </main>

      <PortfolioFooter
        siteSettings={siteSettings}
        navigation={siteSettings.navigation}
        contact={content.contact}
      />

      <CookieAndPolicyModals />
    </>
  );
}
