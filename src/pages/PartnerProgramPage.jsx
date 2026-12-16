import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PartnerHeroSection from "../components/partnerProgram/PartnerHeroSection";
import PartnerMetricsBar from "../components/partnerProgram/PartnerMetricsBar";
import WhyJoinSection from "../components/partnerProgram/WhyJoinSection";
import WeekJourneySection from "../components/partnerProgram/WeekJourneySection";
import RealAssignmentsSection from "../components/partnerProgram/RealAssignmentsSection";
import WhatsIncludedSection from "../components/partnerProgram/WhatsIncludedSection";
import CompletionEarnSection from "../components/partnerProgram/CompletionEarnSection";
import PartnerFaqSection from "../components/partnerProgram/PartnerFaqSection";
import PartnerCtaSection from "../components/partnerProgram/PartnerCtaSection";
import useHeroTheme from "../hooks/useHeroTheme";

export default function PartnerProgramPage() {
  const { user } = useUser();
  const { heroTheme, toggleHeroTheme } = useHeroTheme();
  const isDark = heroTheme === "dark";
  const [isPartner, setIsPartner] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setIsPartner(false);
      return;
    }

    const fetchPartnerStatus = async () => {
      try {
        const backendUrl =
          import.meta.env.VITE_API_URL ||
          import.meta.env.VITE_BACKEND_URL ||
          import.meta.env.VITE_API_BASE_URL ||
          "https://server.datasenseai.com";
        const res = await fetch(`${backendUrl}/careersense/subscription/status?clerkId=${user.id}`);
        const data = await res.json();
        if (data.success) {
          setIsPartner(data.plan === "partner");
        }
      } catch (err) {
        console.error("Error fetching partner subscription status:", err);
      }
    };
    fetchPartnerStatus();
  }, [user?.id]);

  const applyLink = isPartner ? "/dashboard?tab=Partner%20Journey" : "/partner-program/apply";

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-[#0EA8B9] selection:text-white transition-colors duration-300 ${
      isDark ? "bg-[#041024] text-white" : "bg-white text-slate-800"
    }`}>
      <Navbar heroTheme={heroTheme} onToggleHeroTheme={toggleHeroTheme} />
      <main>
        <PartnerHeroSection applyLink={applyLink} isPartner={isPartner} isDark={isDark} />
        <PartnerMetricsBar isDark={isDark} />
        <WhyJoinSection isDark={isDark} />
        <WeekJourneySection />
        <RealAssignmentsSection isDark={isDark} />
        <WhatsIncludedSection isDark={isDark} />
        <CompletionEarnSection isDark={isDark} />
        <PartnerFaqSection isDark={isDark} />
        <PartnerCtaSection applyLink={applyLink} isPartner={isPartner} isDark={isDark} />
      </main>
      <Footer heroTheme={heroTheme} />
    </div>
  );
}
