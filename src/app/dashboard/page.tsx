import { requireUser } from "@/lib/auth";
import { countUsers, listCheckpoints, listGuideEntries, listJournal } from "@/lib/db";
import DashboardTabs from "./DashboardTabs";

export const metadata = { title: "Dashboard — NAVORA" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();
  const [journal, checkpoints, members, guideEntries] = await Promise.all([
    listJournal(user.id),
    listCheckpoints(user.id),
    countUsers(),
    listGuideEntries(),
  ]);

  return (
    <DashboardTabs
      userName={user.name}
      userEmail={user.email}
      journal={journal}
      checkpoints={checkpoints}
      members={members}
      guideEntries={guideEntries}
    />
  );
}
