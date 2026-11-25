import type { Metadata } from "next";
import { AlbumGallery } from "@/components/album-gallery";

export const metadata: Metadata = { title: "The Clocktos Album", description: "Recognition, conversations and shared moments from the Clocktos journey." };
export default function GalleryPage() { return <AlbumGallery standalone />; }
