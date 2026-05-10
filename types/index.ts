export interface NavItem {
  title: string;
  href: string;
  description?: string;
  disabled?: boolean;
  external?: boolean;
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
