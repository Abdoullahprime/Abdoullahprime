export default function WorkspacePostPage({
  params,
}: {
  params: { workspaceId: string; postId: string };
}) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold">Workspace post</h1>
      <p className="text-slate-300">Workspace ID: {params.workspaceId}</p>
      <p className="text-slate-300">Post ID: {params.postId}</p>
    </section>
  );
}
