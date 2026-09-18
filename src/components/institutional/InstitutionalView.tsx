import React from 'react';
import { InstitutionalPageType } from './InstitutionalLayout';
import { FaqPage } from './FaqPage';
import { HelpCenterPage } from './HelpCenterPage';
import { SecurityCenterPage } from './SecurityCenterPage';
import { ReferralPage } from './ReferralPage';
import { TermsPage } from './TermsPage';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';

interface InstitutionalViewProps {
  page: InstitutionalPageType;
  onNavigate: (page: InstitutionalPageType) => void;
  onBack: () => void;
  onOpenMobileMenu?: () => void;
}

export const InstitutionalView: React.FC<InstitutionalViewProps> = ({
  page,
  onNavigate,
  onBack,
  onOpenMobileMenu,
}) => {
  switch (page) {
    case 'faq':
      return (
        <FaqPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    case 'help':
      return (
        <HelpCenterPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    case 'security':
      return (
        <SecurityCenterPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    case 'referral':
      return (
        <ReferralPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    case 'terms':
      return (
        <TermsPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    case 'privacy':
      return (
        <PrivacyPolicyPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
    default:
      return (
        <FaqPage
          onNavigate={onNavigate}
          onBack={onBack}
          onOpenMobileMenu={onOpenMobileMenu}
        />
      );
  }
};
