import Experience from '@/components/Experience';

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return <Experience name={decodeURIComponent(name)} />;
}
