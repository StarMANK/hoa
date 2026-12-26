export interface NavItem {
  id: string;
  nav: string;
}

export interface BrandData {
  short: string;
  predecessor: string;
  predecessorLong: string;
}

export interface HeroData {
  titleLines: string[];
  kicker: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface JoinData {
  kicker: string;
  title: string;
  body: string;
  cta: string;
}

export interface FooterData {
  notes: string[];
  legal: string;
}
