import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Layout from "@/components/layout/Layout";
import PageLoader from "@/components/shared/PageLoader";
import { AuthProvider } from "@/lib/auth";
import ProtectedRoute from "@/components/route/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Home = lazy(() => import("@/pages/Home"));
const PersonalLoans = lazy(() => import("@/pages/PersonalLoans"));
const BusinessLoans = lazy(() => import("@/pages/BusinessLoans"));
const HowItWorks = lazy(() => import("@/pages/HowItWorks"));
const About = lazy(() => import("@/pages/About"));
const Faq = lazy(() => import("@/pages/Faq"));
const Contact = lazy(() => import("@/pages/Contact"));
const Apply = lazy(() => import("@/pages/Apply"));
const BusinessApply = lazy(() => import("@/pages/BusinessApply"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/TermsOfService"));
const Disclaimer = lazy(() => import("@/pages/Disclaimer"));
const CookiePolicy = lazy(() => import("@/pages/CookiePolicy"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const Register = lazy(() => import("@/pages/Register"));
const Login = lazy(() => import("@/pages/Login"));
const ForgotPassword = lazy(() => import("@/pages/ForgotPassword"));
const ResetPassword = lazy(() => import("@/pages/ResetPassword"));

const DashboardLayout = lazy(
  () => import("@/components/dashboard/DashboardLayout"),
);
const DashboardHome = lazy(() => import("@/pages/dashboard/DashboardHome"));
const DashboardProfile = lazy(
  () => import("@/pages/dashboard/DashboardProfile"),
);
const DashboardApplications = lazy(
  () => import("@/pages/dashboard/DashboardApplications"),
);
const DashboardWallet = lazy(() => import("@/pages/dashboard/DashboardWallet"));
const DashboardDocuments = lazy(
  () => import("@/pages/dashboard/DashboardDocuments"),
);
const DashboardNotifications = lazy(
  () => import("@/pages/dashboard/DashboardNotifications"),
);
const DashboardSettings = lazy(
  () => import("@/pages/dashboard/DashboardSettings"),
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/personal-loans" element={<PersonalLoans />} />
              <Route path="/business-loans" element={<BusinessLoans />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/apply" element={<Apply />} />
              <Route path="/business-loans/apply" element={<BusinessApply />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Auth pages use their own split-screen layout, not the marketing Header/Footer */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Authenticated dashboard area */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardHome />} />
              <Route path="profile" element={<DashboardProfile />} />
              <Route path="applications" element={<DashboardApplications />} />
              <Route path="wallet" element={<DashboardWallet />} />
              <Route path="documents" element={<DashboardDocuments />} />
              <Route
                path="notifications"
                element={<DashboardNotifications />}
              />
              <Route path="settings" element={<DashboardSettings />} />
            </Route>
          </Routes>
        </Suspense>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
