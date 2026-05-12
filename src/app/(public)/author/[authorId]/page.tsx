export default async function Author({ params }: { params: Promise<{ authorId: string }> }) {
  const { authorId } = await params;

  return <div>Author {authorId}</div>;
}
