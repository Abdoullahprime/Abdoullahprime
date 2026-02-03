export default function WorkspaceOverviewPage({
  params,
}: {
  params: { workspaceId: string };
}) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold">Workspace overview</h1>
      <p className="text-slate-300">Workspace ID: {params.workspaceId}</p>
    </section>
  );
}
