
import {ThemeSwitcher} from "@/components/theme-switcher";
import Navbar from "@/components/Navbar";

export default function InfosLayout({children}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <Navbar />
      {children}
      <ThemeSwitcher />
    </main>
  );
}
