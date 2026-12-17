import React from "react";
import { scanMaterials } from "@/lib/materials";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProfileAndScoreboard } from "@/components/ProfileAndScoreboard";
import { MethodicsSection } from "@/components/MethodicsSection";
import { DidacticsAndLabSection } from "@/components/DidacticsAndLabSection";
import { MediaJournalSection } from "@/components/MediaJournalSection";
import { ReflectionAndFooter } from "@/components/ReflectionAndFooter";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const materials = scanMaterials();

  const portraitPhoto =
    materials.photos.find((p) => p.name.includes("21.09.18")) ??
    materials.photos.find((p) => p.name.includes("19.11.48")) ??
    materials.photos[0] ??
    null;

  const awardPhoto =
    materials.photos.find((p) => p.name.includes("19.11.48")) ??
    materials.photos[1] ??
    null;

  const docsCount =
    materials.documents.kmzh.length +
    materials.documents.ktzh.length +
    materials.documents.didactics.length;

  return (
    <div className="min-h-screen bg-asphalt text-chalk">
      <Navbar />
      <main>
        <HeroSection
          featuredPhotoUrl={portraitPhoto?.url ?? null}
          secondaryPhotoUrl={
            awardPhoto && awardPhoto.id !== portraitPhoto?.id ? awardPhoto.url : null
          }
          counts={{
            photos: materials.photos.length,
            videos: materials.videos.length,
            docs: docsCount,
          }}
        />
        <ProfileAndScoreboard />
        <MethodicsSection
          kmzhFiles={materials.documents.kmzh}
          ktzhFiles={materials.documents.ktzh}
        />
        <DidacticsAndLabSection didacticFiles={materials.documents.didactics} />
        <MediaJournalSection
          photos={materials.photos}
          videos={materials.videos}
        />
        <ReflectionAndFooter />
      </main>
    </div>
  );
}
