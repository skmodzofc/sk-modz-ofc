import { redirect } from "next/navigation";
import { isActivated } from "@/lib/license";
import Logo from "@/components/Logo";
import ActivateForm from "@/components/ActivateForm";

export const dynamic = "force-dynamic";

export default async function ActivatePage() {
  if (await isActivated()) redirect("/");
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl bg-white p-8 card-shadow">
        <div className="mb-5 flex justify-center">
          <Logo />
        </div>
        <h1 className="text-center text-xl font-extrabold text-ink">
          License <span className="text-magenta">Activation</span>
        </h1>
        <p className="mt-2 text-center text-sm text-muted">
          This copy of the software is not activated yet. Enter the activation
          key you received from the seller to unlock the website.
        </p>
        <ActivateForm />
        <p className="mt-5 text-center text-xs text-muted">
          The key looks like SK MODZ OFC-XXXXXX-XXXXXX-XXXXXX. Activation is one-time —
          after that the site works normally.
        </p>
      </div>
    </main>
  );
}
