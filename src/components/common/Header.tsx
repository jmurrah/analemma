import { locationEnv } from "@/config/env.server";
import { auth } from "@/auth";
import SignOutButton from "@/features/auth/components/SignOutButton";
import LiveTimeLabel from "@/components/common/LiveTimeLabel";
import { formatTimeLabel } from "@/utils/date/formatTimeLabel";

export default async function Header() {
  const session = await auth();
  const initialTimeLabel = formatTimeLabel(new Date());

  return (
    <header className="mb-16 w-full flex flex-col gap-4">
      <div className="w-fill flex flex-wrap gap-3">
        <h1 className="text-3xl text-[var(--primary)]">analemma</h1>
        {session && (
          <div className="flex items-center justify-center gap-4 text-lg ml-auto">
            <SignOutButton />
          </div>
        )}
      </div>
      <div className="w-full flex justify-between text-[var(--text-muted)]">
        <p>
          {`\u{1F4CD}`} {locationEnv.label}
        </p>
        <LiveTimeLabel initialLabel={initialTimeLabel} className="text-sm" />
      </div>
    </header>
  );
}
