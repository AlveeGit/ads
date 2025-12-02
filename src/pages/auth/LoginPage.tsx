import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/contexts/AuthContext";
import { useI18n } from "@contexts/I18nContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/";

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t("auth.emailInvalid"))
      .required(t("auth.emailRequired")),
    password: Yup.string()
      .min(6, t("auth.passwordMinLength"))
      .required(t("auth.passwordRequired")),
  });

  const handleSubmit = async (values: { email: string; password: string }) => {
    setError("");

    try {
      await login(values.email, values.password);
      // Redirect based on role will be handled by route guards
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-4 w-full">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">
            {t("auth.signIn")}
          </CardTitle>
          <CardDescription className="text-center">
            {t("auth.enterCredentials")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative mb-4"
              role="alert"
            >
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, values, handleChange, handleBlur }) => (
              <Form className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {t("auth.email")}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Field
                      as={Input}
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t("auth.emailPlaceholder")}
                      className="pl-10 pr-10"
                      error={
                        touched.email && errors.email ? errors.email : undefined
                      }
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      hideHelper
                    />
                  </div>
                  {touched.email && errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium">
                    {t("auth.password")}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Field
                      as={Input}
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={t("auth.passwordPlaceholder")}
                      className="pl-10 pr-10"
                      error={
                        touched.password && errors.password
                          ? errors.password
                          : undefined
                      }
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      hideHelper
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {touched.password && errors.password && (
                    <p className="text-sm text-destructive">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">{t("auth.rememberMe")}</span>
                  </label>
                  <Link
                    to="/auth/forgot-password"
                    className="text-sm text-primary hover:underline"
                  >
                    {t("auth.forgotPassword")}
                  </Link>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Signing in..." : t("auth.signIn")}
                </Button>

                <div className="text-center text-sm">
                  {t("auth.noAccount")}{" "}
                  <Link
                    to="/auth/register"
                    className="text-primary hover:underline"
                  >
                    {t("auth.signUp")}
                  </Link>
                </div>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
