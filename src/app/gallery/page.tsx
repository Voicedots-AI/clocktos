import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { AlbumGallery } from "@/components/album-gallery";

export const metadata: Metadata = pageMetadata("/gallery", { title: "The Clocktos Album", description: "Recognition, conversations and shared moments from the Clocktos journey." });
export default function GalleryPage() { return <PageSeo path="/gallery"><AlbumGallery standalone /></PageSeo>; }
