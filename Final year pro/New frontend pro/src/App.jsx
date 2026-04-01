// src/App.jsx

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

// AUTH SYSTEM
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// GLOBAL COMPONENTS
import Header from "./components/Header";
import AIAssistant from "./components/AIAssistant";

// HOMEPAGE SECTIONS
import Hero from "./components/Hero";
import {
  WhyChooseSection,
  HowItWorksSection,
  CTABanner,
  Footer as SectionsFooter,
} from "./components/Sections";

// COURSE PAGES
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import PaymentPage from "./pages/PaymentPage";
import EnrollPage from "./pages/EnrollPage";

// NEW LEARNING SYSTEM PAGES
import LearningAssessmentPage from "./pages/LearningAssessmentPage";

// CERTIFICATE PAGE
import CertificatePage from "./pages/CertificatePage";

// QUIZ SYSTEM
import QuizSelect from "./pages/QuizSelect";
import QuizPage from "./pages/QuizPage";
import QuizResult from "./pages/QuizResult";

// DASHBOARD
import Dashboard from "./pages/Dashboard";

// AUTH PAGES
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Logout from "./pages/Logout";

// DEBUG
import { ai_ml_questions } from "./data/questions/ai_ml_questions";
console.log("AI/ML Question Bank Loaded:", ai_ml_questions?.questions?.length || 0);

/**
 * LayoutWrapper
 * - Hides Header and AIAssistant on authentication routes
 */
function LayoutWrapper({ children }) {
  const { pathname } = useLocation();
  const hideUIOn = ["/login", "/signup", "/logout"];
  const hideUI = hideUIOn.includes(pathname);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {!hideUI && <Header />}
      <main className="flex-1">{children}</main>
      {!hideUI && <AIAssistant />}
    </div>
  );
}

/**
 * RedirectAfterQuiz
 * - Redirects to EnrollPage after completing quiz
 */
function RedirectAfterQuiz() {
  const navigate = useNavigate();
  const location = useLocation();
  const { courseId } = location.state || {};

  React.useEffect(() => {
    if (courseId) {
      navigate(`/courses/${courseId}/enroll`, {
        state: { fromQuizCompleted: true },
        replace: true,
      });
    } else {
      navigate("/courses", { replace: true });
    }
  }, [courseId, navigate]);

  return (
    <div className="py-40 text-center text-xl text-gray-700">
      Redirecting you back to your course progress...
    </div>
  );
}

/**
 * Main App Component
 */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <LayoutWrapper>
          <Routes>
            {/* AUTH ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/logout" element={<Logout />} />

            {/* HOME PAGE */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <WhyChooseSection />
                  <HowItWorksSection />
                  <CTABanner />
                  <SectionsFooter />
                </>
              }
            />

            {/* ✅ COURSES SYSTEM (Plural) */}
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/courses/:id/enroll" element={<EnrollPage />} />

            {/* ✅ BACKWARD COMPATIBILITY */}
            <Route
              path="/course/:id"
              element={<Navigate to="/courses/:id" replace />}
            />
            <Route
              path="/course/:id/enroll"
              element={<Navigate to="/courses/:id/enroll" replace />}
            />

            {/* LEARNING ASSESSMENT */}
            <Route
              path="/learning/:courseId/:setId"
              element={<LearningAssessmentPage />}
            />

            {/* CERTIFICATE PAGE */}
            <Route path="/certificate/:courseId" element={<CertificatePage />} />

            {/* QUIZ SYSTEM */}
            <Route path="/quiz" element={<QuizSelect />} />
            <Route path="/quiz/:courseId" element={<QuizPage />} />
            <Route path="/quiz-result" element={<QuizResult />} />

            {/* REDIRECT AFTER QUIZ */}
            <Route path="/redirect-after-quiz" element={<RedirectAfterQuiz />} />

            {/* PAYMENT PAGE */}
            <Route path="/payment" element={<PaymentPage />} />

            {/* DASHBOARD (Protected Route) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 FALLBACK */}
            <Route
              path="*"
              element={
                <div className="py-40 text-center text-2xl text-gray-600">
                  404 – Page Not Found
                </div>
              }
            />
          </Routes>
        </LayoutWrapper>
      </BrowserRouter>
    </AuthProvider>
  );
}
