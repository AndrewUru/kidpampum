import Navbar from "@/components/Navbar";

export default function InfosLayout({children}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <Navbar />
      {children}
    </main>
  );
}
