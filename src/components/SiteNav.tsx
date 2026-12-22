import {
  SideNav,
  SideNavHeading,
  SideNavSection,
  SideNavItem,
} from "@astryxdesign/core/SideNav";
import type { PageLink } from "../lib/posts";

export interface SiteNavProps {
  pages: PageLink[];
  currentSlug?: string;
}

export function SiteNav({ pages, currentSlug }: SiteNavProps) {
  return (
    <SideNav>
      <SideNavHeading heading="Noteboard" headingHref="/" />
      <SideNavSection title="Note">
        {pages.map((page) => (
          <SideNavItem
            key={page.slug}
            label={page.title}
            href={page.url}
            isSelected={page.slug === currentSlug}
          />
        ))}
      </SideNavSection>
    </SideNav>
  );
}