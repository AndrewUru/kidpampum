import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function InfosLayout({children}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
