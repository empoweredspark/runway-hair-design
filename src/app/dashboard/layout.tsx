import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stylist Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-4.5rem)] section-cream">
      {children}
    </div>
  );
}