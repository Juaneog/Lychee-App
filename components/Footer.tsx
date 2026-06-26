import React from 'react';
import { Translation } from '../localization/en';

interface FooterProps {
    t: Translation;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="w-full text-center p-6 text-gray-500 text-xs">
      <p className="max-w-4xl mx-auto">
        <strong>{t.footer.disclaimer.title}:</strong> {t.footer.disclaimer.body}
      </p>
    </footer>
  );
};