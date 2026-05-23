export interface NavItem {
  title: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  links: {
    github?: string;
    docs?: string;
  };
  nav: NavItem[];
}
