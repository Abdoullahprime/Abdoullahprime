export default function WorkspaceResourcesPage({
  params,
}: {
  params: { workspaceId: string };
}) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold">Resources</h1>
      <p className="text-slate-300">Workspace ID: {params.workspaceId}</p>
    </section>
  );
}
