import {
  getCoaches,
  getGalleryImages,
  getPrograms,
  getTestimonials,
  getWebsiteSettings,
} from "@/lib/db";
import { SiteClient } from "@/components/SiteClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const programs = getPrograms();
  const coaches = getCoaches();
  const gallery = getGalleryImages();
  const testimonials = getTestimonials();
  const settings = getWebsiteSettings();

  return (
    <SiteClient
      programs={programs}
      coaches={coaches}
      gallery={gallery}
      testimonials={testimonials}
      settings={settings}
    />
  );
}
