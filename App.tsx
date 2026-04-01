// App.tsx
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ScrollToTop from "./components/ScrollToTop";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CurrencyProvider } from "./contexts/CurrencyContext";
import { useAppDispatch } from "./redux/hooks";
import { LOGOUT } from "./redux/slice/authSlice";

// Pages & Components
import Navigation from "./components/Navigation";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchPlots from "./pages/SearchPlots";
import PlotDetails from "./pages/PlotDetails";
import { AdminDashboard } from "./components/ui/AdminDashboard";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import BuilderAuthForm from "./components/auth/BuilderAuthForm";
import UserAuthForm from "./components/auth/UserAuthForm";
import { BuilderDashboard } from "./components/ui/BuilderDashboard";
import PlanSelectionPage from "./components/ui/PlanSelectionPage";
import PaymentPage from "./components/ui/PaymentPage";
import PropertyCreationForm from "@/components/ui/PropertyCreationForm";
import { LayoutManagement } from "@/components/ui/LayoutManagement";
import EditLayout from "@/components/ui/EditLayout";
import { BuilderProfile } from "./components/ui/BuilderProfile";
import { DetailedLayoutView } from "@/components/DetailedLayoutView";
import ArunaGardenViewerFull from "./components/ArunaGardenViewer";
import ProfilePage from "@/pages/builder/ProfilePage";
import LayoutsPage from "@/pages/builder/LayoutsPage";
import PropertyPreview from "@/components/PropertyPreview";
import UserLayout from "@/components/ui/UserLayoutView";
import FeaturedLayouts from "./components/FeaturedLayouts";
import Interative from "@/components/InteractiveView";
import UserInteractiveView from "@/components/UserInteractiveView";
import About from "@/pages/About";
import Careers from "@/pages/Careers";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import { UserEnquiries } from "@/pages/UserEnquiries";
import { ProfileOTPPage } from "@/pages/builder/ProfileOTPPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import SetPassword from "@/pages/SetPassword";
import SelectPlotPage from "@/pages/SelectPlotPage";
import BuilderSelectPlotPage from "@/pages/BuilderSelectPlotPage";
import StreetViewPage from "@/pages/StreetViewPage";
import BuilderChangePassword from "@/pages/builder/BuilderChangePassword";
import Pricing from "@/pages/Pricing";
import PlanPage from "@/pages/builder/PlanPage";
import MapViewPage from "@/pages/MapViewPage";
import PartnerProgram from "@/pages/PartnerProgram";
import DashoboardOfBuilder from "./components/ui/DashboardOfBuilder";
import PropertyAnalytics from "./components/ui/PropertyAnalytics";
import AdminAuthForm from "./components/auth/AdminAuthForm";
import { AdminLayouts } from "./components/ui/AdminLayouts";
import { AdminBuilderBoard } from "./components/ui/AdminBuilderBoard";
import { AdminEnquiryBoard } from "./components/ui/AdminEnquiryBoard";
import { LayoutEnquires } from "./components/ui/LayoutEnquiryBuilder";
import EnquiryFollowUpPage from "./components/ui/EnquiryFollowUpPage";
import AdminSubscriptionMainPage from "./components/AdminSubscription/AdminSubscriptionMainPage";
import { PropertyEnquiries } from "./components/ui/PropertyEnquiries";
import BuilderTeamRegisterForm from "./components/auth/BuilderTeamRegisterForm";


// Component to block browser back button on sensitive routes
function BlockSensitiveRoutes() {
  const location = useLocation();

  const sensitivePaths = [
    "/builderDashboard",
    "/builderAuthForm",
    "/userAuthForm",
    "/admin",
    "/adminDashboard"
  ];

  const isOnSensitivePath = sensitivePaths.some(path =>
    location.pathname.startsWith(path)
  );

  useEffect(() => {
    if (isOnSensitivePath) {
      window.history.pushState(null, "", window.location.href);

      window.onpopstate = function () {
        window.history.go(1);
      };

      return () => {
        window.onpopstate = null;
      };
    }
  }, [location.pathname, isOnSensitivePath]);

  return null;
}

function AppRouter() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const hideNavPaths = [
    "/builderAuthForm",
    "/userAuthForm",
    "/builderDashboard",
    "/builder-change-password",
    "/builder-select-plot",
    "/admin",
    "/adminDashboard"
  ];

  // Check if select-plot or street-view is accessed from builder flow
  const isBuilderFlow = location.state?.fromBuilder ||
    (location.pathname === '/select-plot' && location.state?.getPropertyValues) ||
    (location.pathname === '/street-view' && location.state?.mapLocation);

  const showNav = !hideNavPaths.some(path => location.pathname.startsWith(path)) && !isBuilderFlow;

  return (
    <div className="min-h-screen bg-gray-50">
      {showNav && <Navigation />}

      <Routes>
        {/* Public Routes - accessible to all */}
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/partner-program" element={<PartnerProgram />} />
        <Route path="/map-view" element={<MapViewPage />} />

        {/* Agent Dashboard */}
        {/* <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}
        <Route path="/builder-property-creation" element={<PropertyCreationForm />} />

        {/* User Routes - blocked for builders */}
        <Route path="/featured-layouts" element={<ProtectedRoute blockRole="builder"><FeaturedLayouts /></ProtectedRoute>} />
        <Route path="/login" element={<ProtectedRoute blockRole="builder"><Login /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute blockRole="builder"><SearchPlots /></ProtectedRoute>} />
        <Route path="/plot/:id" element={<ProtectedRoute blockRole="builder"><PlotDetails /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute blockRole="builder"><Settings /></ProtectedRoute>} />
        <Route path="/User-Layout" element={<ProtectedRoute blockRole="builder"><UserLayout /></ProtectedRoute>} />
        <Route path="/layout/:id" element={<ProtectedRoute blockRole="builder"><UserLayout /></ProtectedRoute>} />
        <Route path="/property-preview" element={<ProtectedRoute blockRole="builder"><PropertyPreview /></ProtectedRoute>} />
        <Route path="/userView" element={<ProtectedRoute blockRole="builder"><UserInteractiveView /></ProtectedRoute>} />
        <Route path="/my-enquiries" element={<ProtectedRoute blockRole="builder"><UserEnquiries /></ProtectedRoute>} />
        <Route path="/set-password" element={<SetPassword />} />
        <Route path="/select-plot" element={<SelectPlotPage />} />
        <Route path="/builder-select-plot" element={<BuilderSelectPlotPage />} />
        <Route path="/street-view" element={<StreetViewPage />} />
        <Route path="/builder-change-password" element={<BuilderChangePassword />} />

        {/* Profile OTP - Fullscreen */}
        <Route path="/builderDashboard/profile-otp" element={
          <ProtectedRoute requiredRole="builder">
            <ProfileOTPPage />
          </ProtectedRoute>
        } />

        {/* Plan Page - Fullscreen */}
        <Route path="/builderDashboard/plan" element={
          <ProtectedRoute requiredRole="builder">
            <PlanPage />
          </ProtectedRoute>
        } />

        {/* Builder Dashboard with Nested Routes */}
        <Route
          path="/builderDashboard/*"
          element={
            <ProtectedRoute requiredRole="builder">
              <BuilderDashboard onLogout={() => {
                dispatch(LOGOUT());
                dispatch({ type: 'CLEAR_OTP_DATA' });

                // Clear all user-specific data
                const userId = sessionStorage.getItem("UserId");
                if (userId) {
                  sessionStorage.removeItem(`planShown_${userId}`);
                }

                sessionStorage.removeItem("storedProfile");
                sessionStorage.removeItem("sellerId2");
                sessionStorage.removeItem("UserId");
                sessionStorage.removeItem("planShown");
                sessionStorage.removeItem("userAuth");
                sessionStorage.removeItem("userDetails");
                sessionStorage.removeItem("plots7_user_type");
                sessionStorage.removeItem("plots7_first_visit");
                sessionStorage.removeItem('userId1');
                localStorage.removeItem('token');
                navigate("/");
                window.location.reload();
              }} />
            </ProtectedRoute>
          }
        >
          <Route path="new-layout" element={<PropertyCreationForm />} />
          <Route path="edit-layout/:id" element={<EditLayout />} />
          <Route path="layouts" element={<LayoutManagement />} />
          <Route path="interactiveLayout/:id" element={<Interative />} />
          <Route path="viewLayout/:id" element={<ArunaGardenViewerFull />} />
          <Route path="propertyAnalytics" element={<PropertyAnalytics />} />
          <Route path="detailedLayout/:id" element={<DetailedLayoutView />} />
          <Route path="layoutEnquires/:propertyId" element={<LayoutEnquires />} />
          <Route path="enquiresFollowup" element={<EnquiryFollowUpPage />} />
          <Route path="enquiries/:propertyId" element={<PropertyEnquiries />} />
          <Route path="teamManagement" element={<BuilderTeamRegisterForm />} />
        </Route>
        <Route
          path="/adminDashboard/*"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard onLogout={() => {
                dispatch(LOGOUT());
                dispatch({ type: 'CLEAR_OTP_DATA' });

                // Clear all user-specific data
                const userId = sessionStorage.getItem("UserId");
                if (userId) {
                  sessionStorage.removeItem(`planShown_${userId}`);
                }

                sessionStorage.removeItem("storedProfile");
                sessionStorage.removeItem("sellerId2");
                sessionStorage.removeItem("UserId");
                sessionStorage.removeItem("planShown");
                sessionStorage.removeItem("userAuth");
                sessionStorage.removeItem("userDetails");
                sessionStorage.removeItem("plots7_user_type");
                sessionStorage.removeItem("plots7_first_visit");
                sessionStorage.removeItem('userId1');
                localStorage.removeItem('token');

                navigate("/");
                window.location.reload();
              }} />
            </ProtectedRoute>
          }
        >
          <Route path="layouts" element={<AdminLayouts />} />
          <Route path="builders" element={<AdminBuilderBoard />} />
          <Route path="enquiries" element={<AdminEnquiryBoard />} />
          <Route path="subscription" element={<AdminSubscriptionMainPage />} />
        </Route>
        {/* Legacy routes */}
        <Route path="/profile" element={<BuilderProfile />} />
        <Route path="/builder/layouts" element={<LayoutsPage />} />
        <Route path="/payment" element={<PaymentPage />} />

        {/* Auth Pages */}
        <Route
          path="/builderAuthForm"
          element={
            <BuilderAuthForm
              onLogin={() => {
                sessionStorage.setItem("planShown", "false");
                navigate("/builderDashboard", { replace: true });
              }}
              onBack={() => navigate("/", { replace: true })}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <AdminAuthForm
              onLogin={() => {
                sessionStorage.setItem("planShown", "false");
                navigate("/adminDashboard", { replace: true });
              }}
              onBack={() => navigate("/", { replace: true })}
            />
          }
        />
        <Route
          path="/userAuthForm"
          element={
            <UserAuthForm
              onLogin={() => navigate("/", { replace: true })}
              onBack={() => navigate("/", { replace: true })}
            />
          }
        />

        {/* Signup Routes */}
        <Route path="/userAuthForm?mode=signup" element={<UserAuthForm onLogin={() => navigate("/", { replace: true })} onBack={() => navigate("/", { replace: true })} />} />
        <Route path="/builderAuthForm?mode=signup" element={<BuilderAuthForm onLogin={() => { sessionStorage.setItem("planShown", "false"); navigate("/builderDashboard", { replace: true }); }} onBack={() => navigate("/", { replace: true })} />} />

        {/* Fallback 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

const queryClient = new QueryClient();

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <CurrencyProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter future={{ v7_relativeSplatPath: true }}>
              <ScrollToTop />
              <BlockSensitiveRoutes />
              <AppRouter />
            </BrowserRouter>
          </TooltipProvider>
        </CurrencyProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;