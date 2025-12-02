import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute, PublicOnlyRoute } from "@/routes/guards";

// Layouts
import AdminLayout from "@/layouts/AdminLayout";
import AdvertiserLayout from "@/layouts/AdvertiserLayout";
import AuthLayout from "@/layouts/AuthLayout";

// Auth Pages
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";

// Admin Pages
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminCampaigns from "@/pages/admin/Campaigns";
import AdminMedia from "@/pages/admin/Media";
import AdminUsers from "@/pages/admin/Users";
import AdminSettings from "@/pages/admin/Settings";
import AdminAnalytics from "@/pages/admin/Analytics";
import AdminSystemStatus from "@/pages/admin/SystemStatus";
import AdminCompliance from "@/pages/admin/Compliance";
import AdminTesting from "@/pages/admin/Testing";
import AdminUtilities from "@/pages/admin/Utilities";

// Advertiser Pages
import AdvertiserDashboard from "@/pages/advertiser/Dashboard";
import AdvertiserCampaigns from "@/pages/advertiser/Campaigns";
import AdvertiserAnalytics from "@/pages/advertiser/Analytics";
import AdvertiserMedia from "@/pages/advertiser/Media";
import AdvertiserQRManager from "@/pages/advertiser/QRManager";
import AdvertiserPreview from "@/pages/advertiser/Preview";

// Other Pages
import NotFoundPage from "@/pages/NotFoundPage";

const App: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<AuthLayout />}>
        <Route
          path="/auth/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/auth/register"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="campaigns" element={<AdminCampaigns />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="system-status" element={<AdminSystemStatus />} />
        <Route path="compliance" element={<AdminCompliance />} />
        <Route path="testing" element={<AdminTesting />} />
        <Route path="utilities" element={<AdminUtilities />} />
      </Route>

      {/* Advertiser Routes */}
      <Route
        path="/advertiser"
        element={
          <ProtectedRoute requiredRole="advertiser">
            <AdvertiserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdvertiserDashboard />} />
        <Route path="campaigns" element={<AdvertiserCampaigns />} />
        <Route path="analytics" element={<AdvertiserAnalytics />} />
        <Route path="media" element={<AdvertiserMedia />} />
        <Route path="qr" element={<AdvertiserQRManager />} />
        <Route path="preview" element={<AdvertiserPreview />} />
      </Route>

      {/* Root Redirect */}
      <Route path="/" element={<Navigate to="/auth/login" replace />} />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default App;
