// Public portfolio shell. Site chrome (sticky glass nav, footer with the
// Sacramento signature + ember dot) lands here during development.
export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="flex-1">{children}</main>;
}
