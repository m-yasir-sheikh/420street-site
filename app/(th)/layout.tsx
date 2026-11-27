import RootDocument, { rootMetadata } from "@/components/RootDocument";

export const metadata = rootMetadata;

export default function ThaiLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="th">{children}</RootDocument>;
}
