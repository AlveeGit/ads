import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Button } from "@components/ui/Button";
import { User, UserRole } from "@utils/mockUsers";

const roleOptions = [
  { label: "Advertiser", value: "advertiser" },
  { label: "Admin", value: "admin" },
];

const UserSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  role: Yup.string().required("Role is required"),
});

type UserFormProps = {
  user?: User;
  mode: "create" | "edit";
  onSubmit: (
    values: Omit<User, "id" | "createdAt" | "lastLogin" | "status">
  ) => void;
  onCancel: () => void;
};

const UserForm: React.FC<UserFormProps> = ({
  user,
  mode,
  onSubmit,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-md w-full p-6 relative">
        <button
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
          onClick={onCancel}
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-xl font-bold mb-4 flex items-center">
          {mode === "create" ? "Create User" : "Edit User"}
        </h2>
        <Formik
          initialValues={{
            name: user?.name || "",
            email: user?.email || "",
            role: user?.role || "advertiser",
          }}
          validationSchema={UserSchema}
          onSubmit={(values) => {
            onSubmit(values);
          }}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name *</label>
                <Field
                  name="name"
                  className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                  placeholder="Full name"
                />
                {errors.name && touched.name && (
                  <div className="text-red-600 text-xs mt-1">{errors.name}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Email *
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                  placeholder="Email address"
                />
                {errors.email && touched.email && (
                  <div className="text-red-600 text-xs mt-1">
                    {errors.email}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role *</label>
                <Field
                  as="select"
                  name="role"
                  className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                >
                  {roleOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Field>
                {errors.role && touched.role && (
                  <div className="text-red-600 text-xs mt-1">{errors.role}</div>
                )}
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outline" type="button" onClick={onCancel}>
                  Cancel
                </Button>
                <Button variant="default" type="submit" disabled={isSubmitting}>
                  {mode === "create" ? "Create" : "Save Changes"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default UserForm;
