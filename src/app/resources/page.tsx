import { db } from "@/lib/db";
import { requireActivated } from "@/lib/license";
import { getSessionUser } from "@/lib/auth";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";
import ResourcesClient, { type TutorialDTO } from "@/components/ResourcesClient";

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  await requireActivated();
  const user = await getSessionUser();
  const rows = await db.tutorial.findMany({ orderBy: { sort: "asc" } });
  const tutorials: TutorialDTO[] = rows.map((t) => {
    let downloads: { label: string; url: string }[] = [];
    try {
      downloads = JSON.parse(t.downloads || "[]");
    } catch {
      downloads = [];
    }
    return {
      id: t.id,
      name: t.name,
      description: t.description,
      image: t.image,
      videoUrl: t.videoUrl,
      downloads,
    };
  });

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-7xl px-3 pb-24 pt-10 sm:px-5 lg:pb-16">
        <h1 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          PRODUCT <span className="text-magenta">TUTORIAL</span>
        </h1>
        <p className="mt-2 text-center text-sm text-muted sm:text-base">
          Find step-by-step installation guides for your purchased software.
        </p>
        <ResourcesClient tutorials={tutorials} />
      </main>
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
