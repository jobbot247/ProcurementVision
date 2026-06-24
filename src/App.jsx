import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import ContactPage from "./pages/ContactPage";
import SearchPage from "./pages/SearchPage";
import NotFoundPage from "./pages/NotFoundPage";
import Seo from "./components/Seo";

export default function App() {
  return (
    <>
      <Seo />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/news" element={<BlogPage />} />
          <Route path="/blogs" element={<Navigate to="/news" replace />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/procure-to-pay-p2p" element={<BlogPostPage />} />
          <Route
            path="/does-software-application-solve-sarbanes-oxley-compliance-issues"
            element={<BlogPostPage />}
          />
          <Route path="/contacts" element={<ContactPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/contact" element={<Navigate to="/contacts" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
