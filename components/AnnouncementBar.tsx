import { siteConfig } from '@/lib/site-config';

export default function AnnouncementBar() {
  return (
    <div className="bg-cocoa text-canvas text-center py-2.5 px-4 text-[11px] tracking-[0.18em] uppercase font-sans">
      {siteConfig.announcementText}
    </div>
  );
}
