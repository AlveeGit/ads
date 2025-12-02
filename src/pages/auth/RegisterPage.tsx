import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useAuth } from "@contexts/AuthContext";
import { useI18n } from "@contexts/I18nContext";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/Card";
import { Eye, EyeOff, Mail, Lock, User, UserCheck } from "lucide-react";
import { UserRole } from "@contexts/AuthContext";

const RegisterPage: React.FC = () => {
  const { signUp } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t("auth.emailInvalid"))
      .required(t("auth.emailRequired")),
    password: Yup.string()
      .min(6, t("auth.passwordMinLength"))
      .required(t("auth.passwordRequired")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], t("auth.passwordsDoNotMatch"))
      .required(t("auth.confirmPasswordRequired")),
    role: Yup.string()
      .oneOf(["admin", "advertiser"], "Please select a valid role")
      .required("Role is required"),
  });

  const handleSubmit = async (values: {
    email: string;
    password: string;
    confirmPassword: string;
    role: UserRole;
  }) => {
    setIsLoading(true);
    try {
      await signUp(values.email, values.password, values.role);
      navigate("/auth/login");
    } catch (error: any) {
      console.error("Registration error:", error);
      // Handle specific Firebase auth errors
      if (error.code === "auth/email-already-in-use") {
        // Show error message
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-4 w-full">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">
            {t("auth.signUp")}
          </CardTitle>
          <CardDescription className="text-center">
            {t("auth.createAccount")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Formik
            initialValues={{
              email: "",
              password: "",
              confirmPassword: "",
              role: "advertiser" as UserRole,
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({
              errors,
              touched,
              values,
              handleChange,
              handleBlur,
              setFieldValue,
            }) => (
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
                      className="pl-10"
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

                <div className="space-y-2">
                  <label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium"
                  >
                    {t("auth.confirmPassword")}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Field
                      as={Input}
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder={t("auth.confirmPasswordPlaceholder")}
                      className="pl-10 pr-10"
                      error={
                        touched.confirmPassword && errors.confirmPassword
                          ? errors.confirmPassword
                          : undefined
                      }
                      value={values.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      hideHelper
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <p className="text-sm text-destructive">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="role" className="text-sm font-medium">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFieldValue("role", "advertiser")}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        values.role === "advertiser"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <User className="h-5 w-5 mx-auto mb-2" />
                      <span className="text-sm font-medium">Advertiser</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFieldValue("role", "admin")}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        values.role === "admin"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <UserCheck className="h-5 w-5 mx-auto mb-2" />
                      <span className="text-sm font-medium">Admin</span>
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  loading={isLoading}
                  disabled={isLoading}
                >
                  {t("auth.signUp")}
                </Button>

                <div className="text-center text-sm">
                  {t("auth.hasAccount")}{" "}
                  <Link
                    to="/auth/login"
                    className="text-primary hover:underline"
                  >
                    {t("auth.signIn")}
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

export default RegisterPage;
