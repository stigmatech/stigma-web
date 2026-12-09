import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import { SanityAnnouncementBarClient } from "./SanityAnnouncementBarClient";

interface SiteSettingsData {
  announcementEnabled?: boolean;
  announcementBadge?: string;
  announcementText?: string;
  announcementLinkLabel?: string;
  announcementLinkUrl?: string;
}

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  announcementEnabled,
  announcementBadge,
  announcementText,
  announcementLinkLabel,
  announcementLinkUrl
}`;

export default async function SanityAnnouncementBar() {
  if (!isSanityConfigured || !client) return null;

  try {
    const settings = await client.fetch<SiteSettingsData | null>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );

    if (!settings?.announcementEnabled || !settings.announcementText?.trim()) {
      return null;
    }

    return (
      <SanityAnnouncementBarClient
        badge={settings.announcementBadge}
        text={settings.announcementText}
        linkLabel={settings.announcementLinkLabel}
        linkUrl={settings.announcementLinkUrl}
      />
    );
  } catch {
    return null;
  }
}
