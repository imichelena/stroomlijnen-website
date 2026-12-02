import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import {useHistorySelector} from '@docusaurus/theme-common';

// Keep the same visible NL / EN control as the sector sites. Docusaurus resolves
// the equivalent document route; its locale-prefixed URL needs a full navigation.
export default function LocaleDropdownNavbarItem({mobile}: {mobile?: boolean}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const alternate = useAlternatePageUtils();
  const search = useHistorySelector(history => history.location.search);
  const hash = useHistorySelector(history => history.location.hash);
  if (mobile) return null;
  return <nav className="sl-languages" aria-label={currentLocale === 'en' ? 'Language' : 'Taal'}>
    {['nl','en'].map((locale, index) => <React.Fragment key={locale}>
      {index > 0 && <span aria-hidden="true">/</span>}
      <a href={`${alternate.createUrl({locale, fullyQualified:false})}${search}${hash}`}
        lang={locale} hrefLang={locale} aria-label={locale === 'nl' ? 'Nederlands' : 'English'}
        aria-current={locale === currentLocale ? 'page' : undefined}>{locale.toUpperCase()}</a>
    </React.Fragment>)}
  </nav>;
}
