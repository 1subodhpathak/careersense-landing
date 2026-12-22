import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import HomePage from "./pages/HomePage";
import CareerGpsPage from "./pages/CareerGpsPage";
import LinkedInOptimizerPage from "./pages/LinkedInOptimizerPage";
import PartnerProgramPage from "./pages/PartnerProgramPage";
import DataAnalystFellowshipPage from "./pages/DataAnalystFellowshipPage";
import PricingPage from "./pages/PricingPage";
import ServicesPage from "./pages/ServicesPage";
import ResumeExamplesIndexPage from "./pages/ResumeExamplesIndexPage";
import ResumeGuidesIndexPage from "./pages/ResumeGuidesIndexPage";
import {
  RESUME_EXAMPLE_ROLES,
  STUDENT_RESUME_EXAMPLES,
  RESUME_TEMPLATE_EXAMPLES,
} from "./data/resumeExampleSeo";
import WelcomeTokensModal from "./components/common/WelcomeTokensModal";
import PageVisitTracker from "./components/common/PageVisitTracker";

const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ServicePlaceholderPage = lazy(() => import("./pages/ServicePlaceholderPage"));
const CareerAssessment = lazy(() => import("./pages/CareerAssessment"));
const PublicProfilePage = lazy(() => import("./pages/PublicProfilePage"));
const ELearningPage = lazy(() => import("./pages/ELearningPage"));
const EbookReaderPage = lazy(() => import("./pages/EbookReaderPage"));
const FellowshipApplicationPage = lazy(() => import("./pages/FellowshipApplicationPage"));
const PartnerApplicationPage = lazy(() => import("./pages/PartnerApplicationPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const AdminSubmissionsPage = lazy(() => import("./pages/AdminSubmissionsPage"));
const UnsubscribePage = lazy(() => import("./pages/UnsubscribePage"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="h-9 w-9 animate-spin rounded-full border-[3.5px] border-slate-200 border-t-sky-600" />
    </div>
  );
}

function ProtectedRoute({ children }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}

function ExternalRedirect({ url }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <PageVisitTracker site="careersense" />
      <WelcomeTokensModal />
      <Suspense fallback={<PageLoader />}>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route
          path="/resume-examples"
          element={<ResumeExamplesIndexPage examples={RESUME_EXAMPLE_ROLES} />}
        />
        <Route
          path="/student-resume-examples"
          element={
            <ResumeExamplesIndexPage
              examples={STUDENT_RESUME_EXAMPLES}
              title="Student and Fresher Resume Examples"
              description="Explore editable resume samples for college students, freshers, interns, final-year candidates, and students from leading Indian institutes."
              eyebrow="Student resume library"
              canonical="/student-resume-examples"
            />
          }
        />
        <Route
          path="/resume-templates"
          element={
            <ResumeExamplesIndexPage
              examples={RESUME_TEMPLATE_EXAMPLES}
              title="Resume Templates for Every Application"
              description="Choose an editable ATS-friendly, one-page, modern, professional, or academic resume template and customize it in CareerSense."
              eyebrow="Resume template library"
              canonical="/resume-templates"
            />
          }
        />
        <Route path="/resume-guides" element={<ResumeGuidesIndexPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CartPage />} />
        <Route path="/unsubscribe" element={<UnsubscribePage />} />
        <Route path="/u/:publicId" element={<PublicProfilePage />} />
        <Route path="/public-profile/:publicId" element={<PublicProfilePage />} />
        <Route
          path="/career-assessment"
          element={
            <ProtectedRoute>
              <CareerAssessment />
            </ProtectedRoute>
          }
        />
        <Route path="/career-gps" element={<CareerGpsPage />} />
        <Route path="/linkedin-optimizer" element={<LinkedInOptimizerPage />} />
        <Route path="/partner-program" element={<PartnerProgramPage />} />
        <Route
          path="/partner-program/apply"
          element={
            <ProtectedRoute>
              <PartnerApplicationPage />
            </ProtectedRoute>
          }
        />
        <Route path="/fellowships/:programId" element={<DataAnalystFellowshipPage />} />
        <Route
          path="/fellowships/:programId/apply"
          element={
            <ProtectedRoute>
              <FellowshipApplicationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/fellowships/apply"
          element={
            <ProtectedRoute>
              <FellowshipApplicationPage />
            </ProtectedRoute>
          }
        />
        <Route path="/learning/:slug" element={<ProtectedRoute><ELearningPage /></ProtectedRoute>} />
        <Route path="/ebooks/:slug" element={<ProtectedRoute><EbookReaderPage /></ProtectedRoute>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-submissions"
          element={
            <ProtectedRoute>
              <AdminSubmissionsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/resume-builder" element={<ExternalRedirect url="https://resume.careersenseai.com/" />} />
        <Route path="/cover-letter-builder" element={<ExternalRedirect url="https://coverletter.careersenseai.com/" />} />
        <Route path="/ats-checker" element={<ExternalRedirect url="https://ats.careersenseai.com/" />} />
        <Route path="/interview-simulator" element={<ServicePlaceholderPage />} />
        <Route path="/skill-certification" element={<ExternalRedirect url="https://certifi.careersenseai.com/" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
