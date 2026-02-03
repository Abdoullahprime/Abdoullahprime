export default function ProfilePage({ params }: { params: { userId: string } }) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold">Profile</h1>
      <p className="text-slate-300">User ID: {params.userId}</p>
    </section>
  );
}
