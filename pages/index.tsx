import React from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Link from '@lib/LocaleLink';
import styled from 'styled-components';

import { CipherLadder, Footer, Hero, Roadmap, Seo, StartHereCard } from '@molecues';
import CategoryChips from '@molecues/CategoryChips';
import HeadingRule from '@ornaments/HeadingRule';
import { GreatPrimer } from '@typography';
import { getRootCategories, liveCount } from '@learning/categories';
import Section from '@atoms/Section/Section';
import { leather } from '@theme/mixins';
import { Sunburst } from '@ornaments';
import { Minion } from '@typography';
import { SITE_URL } from '@lib/sitemap-data';

// The cabinet has no band: the cards lie directly on the desk
// patchwork (spec 06 §1, band 3). Only the container is fixed.
const LadderZone = styled.section`
  flex: 1 0 auto;
  padding: 64px 0 72px;

  & > div {
    margin: 0 auto;
    width: 100%;
    max-width: 1280px;
    padding: 0 16px;
  }
`;

const RoadmapSection = styled(Section)`
  padding: 64px 0 72px;

  & > div {
    margin: 0 auto;
    width: 100%;
    max-width: 720px;
  }
`;

const IdentifySection = styled(Section)`
  padding: 64px 0 72px;

  & > div {
    margin: 0 auto;
    width: 100%;
    max-width: 720px;
  }
`;

// Navy leather card with a sunburst corner: the identify call-out.
const IdentifyCard = styled(Link)`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radius.leather};
  ${leather('navy', 0.1)}
  text-decoration: none;
  transition: transform 120ms ease-out;

  &:hover {
    transform: translateY(-2px);
  }

  ${GreatPrimer} {
    color: ${({ theme }) => theme.ink.cream};
  }

  ${Minion} {
    color: ${({ theme }) => theme.ink.creamMuted};
  }
`;

const CardSunburst = styled.span`
  position: absolute;
  right: -40px;
  top: -40px;
  color: ${({ theme }) => theme.metal.brass.light};
  pointer-events: none;
`;

// Landing page (#73): hero, pinned "Start here", the cipher ladder
// (#74) and the roadmap (#75).
const Index: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <>
      <Seo
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        path="/"
        jsonLd={[
          {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: t('name'),
            url: SITE_URL,
            logo: `${SITE_URL}/icon-512.png`,
            description: t('seo.home.description'),
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: t('name'),
            url: SITE_URL,
            description: t('seo.home.description'),
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />
      <Hero />
      <StartHereCard />
      <div>
        <HeadingRule on="dark">{t('categories.labels.browseByFamily')}</HeadingRule>
        <CategoryChips
          ids={getRootCategories()}
          counts={Object.fromEntries(getRootCategories().map((root) => [root, liveCount(root)]))}
          seeAllPath="/category"
        />
      </div>
      <LadderZone id="cipher-ladder">
        <div>
          <CipherLadder />
        </div>
      </LadderZone>
      <IdentifySection stitch="both" zone="identify">
        <div>
          <IdentifyCard href="/identify">
            <CardSunburst aria-hidden="true">
              <Sunburst size={160} radius={80} rays={12} />
            </CardSunburst>
            <GreatPrimer as="h2">{t('home.identify.title')}</GreatPrimer>
            <Minion>{t('home.identify.subtitle')}</Minion>
          </IdentifyCard>
        </div>
      </IdentifySection>
      <RoadmapSection stitch="both" zone="description">
        <div>
          <Roadmap />
        </div>
      </RoadmapSection>
      <Footer />
    </>
  );
};

Index.displayName = 'Index';

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...await serverSideTranslations(locale, ['common']),
    },
  };
};

export default Index;
