export function generateStaticParams() {
  return [{ id: "demo" }];
}

export default function ResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
