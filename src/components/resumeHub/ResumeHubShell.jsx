import { useEffect } from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import useHeroTheme from "../../hooks/useHeroTheme";

export default function ResumeHubShell({
  title,
  description,
  heroTheme: controlledTheme,
  onToggleHeroTheme,
  children,
}) {
  const internalTheme = useHeroTheme();
  const heroTheme = controlledTheme ?? internalTheme.heroTheme;
  const toggleHeroTheme = onToggleHeroTheme ?? internalTheme.toggleHeroTheme;
  const isDark = heroTheme === "dark";

  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute("content", description);
      }
    }
  }, [title, description]);

  return (
    <div
      className={`min-h-screen overflow-x-hidden font-sans transition-colors duration-300 ${
        isDark ? "bg-[#041024] text-white" : "bg-[#f8fbff] text-slate-950"
      }`}
    >
      <Navbar heroTheme={heroTheme} onToggleHeroTheme={toggleHeroTheme} />
      <main>{children}</main>
      <Footer heroTheme={heroTheme} />
    </div>
  );
}
