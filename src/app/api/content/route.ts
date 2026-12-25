import { NextResponse } from "next/server";
import {
  getPrograms,
  getCoaches,
  getGalleryImages,
  getTestimonials,
  getWebsiteSettings,
} from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    programs: getPrograms(),
    coaches: getCoaches(),
    gallery: getGalleryImages(),
    testimonials: getTestimonials(),
    settings: getWebsiteSettings(),
  });
}
