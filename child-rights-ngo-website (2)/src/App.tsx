import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminApp from "./admin/AdminApp";
import { PublicError, PublicLayout } from "./components/PublicLayout";
import { Button, LoadingState, Logo } from "./components/ui";
import { CmsProvider, useCms } from "./context/CmsContext";
import { AboutPage, BeneficiariesPage, CmsPage, FocusAreasPage, GalleryPage, MissionVisionPage, NotFoundPage, ResourcesPage, SuccessStoriesPage, TeamPage } from "./pages/ContentPages";
import { ContactPage, GetInvolvedPage, VolunteerPage } from "./pages/FormPages";
import Home from "./pages/Home";
import { ArticlePage, EventsPage, NewsPage, ProjectDetailPage, ProjectsPage } from "./pages/ListingPages";

function ApplicationRoutes() {
  const { loading, error, retry } = useCms();
  if (loading) return <div className="flex min-h-screen flex-col items-center justify-center bg-canvas"><Logo /><div className="w-full"><LoadingState label="Opening the ChildVoice content platform…" /></div></div>;
  if (error) return <PublicError><h1 className="text-lg font-bold">The content platform could not start</h1><p className="mt-2 text-sm leading-6">{error}</p><p className="mt-2 text-xs">Check that this browser permits IndexedDB storage and Web Crypto, then retry.</p><Button className="mt-4" onClick={() => void retry()}>Retry database connection</Button></PublicError>;
  return <Routes>
    <Route path="/admin/*" element={<AdminApp />} />
    <Route element={<PublicLayout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="mission-vision" element={<MissionVisionPage />} />
      <Route path="team" element={<TeamPage />} />
      <Route path="focus-areas" element={<FocusAreasPage />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:slug" element={<ProjectDetailPage />} />
      <Route path="news" element={<NewsPage />} />
      <Route path="news/:slug" element={<ArticlePage />} />
      <Route path="success-stories" element={<SuccessStoriesPage />} />
      <Route path="events" element={<EventsPage />} />
      <Route path="beneficiaries" element={<BeneficiariesPage />} />
      <Route path="resources" element={<ResourcesPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="volunteer" element={<VolunteerPage />} />
      <Route path="get-involved" element={<GetInvolvedPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="privacy-policy" element={<CmsPage fixedSlug="privacy-policy" />} />
      <Route path="child-safeguarding-policy" element={<CmsPage fixedSlug="child-safeguarding-policy" />} />
      <Route path="pages/:slug" element={<CmsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><CmsProvider><ApplicationRoutes /></CmsProvider></BrowserRouter></MotionConfig>;
}
