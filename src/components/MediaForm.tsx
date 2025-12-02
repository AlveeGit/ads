import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Button } from "@components/ui/Button";
import MediaUpload from "@components/MediaUpload";
import { MediaItem, MediaStatus } from "@utils/mockMedia";

const mediaTypeOptions = [
  { value: "image/jpeg", label: "Image (JPEG)" },
  { value: "image/png", label: "Image (PNG)" },
  { value: "image/gif", label: "Image (GIF)" },
  { value: "video/mp4", label: "Video (MP4)" },
  { value: "video/mov", label: "Video (MOV)" },
  { value: "video/avi", label: "Video (AVI)" },
];

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Flagged", value: "flagged" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

const MediaSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  type: Yup.string().required("Type is required"),
  url: Yup.string().required("Media URL is required"),
  uploader: Yup.string().required("Uploader is required"),
  status: Yup.string().required("Status is required"),
});

type MediaFormProps = {
  media?: MediaItem;
  mode: "create" | "edit";
  onSubmit: (
    values: Omit<MediaItem, "id" | "createdAt" | "uploadedAt">
  ) => void;
  onCancel: () => void;
};

const MediaForm: React.FC<MediaFormProps> = ({
  media,
  mode,
  onSubmit,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
          onClick={onCancel}
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-xl font-bold mb-4 flex items-center">
          {mode === "create" ? "Create Media" : "Edit Media"}
        </h2>
        <Formik
          initialValues={{
            name: media?.name || "",
            type: media?.type || "image/jpeg",
            url: media?.url || "",
            uploader: media?.uploader || "",
            status: media?.status || "pending",
            reported: media?.reported || false,
          }}
          validationSchema={MediaSchema}
          onSubmit={(values) => {
            onSubmit(values);
          }}
        >
          {({ values, setFieldValue, errors, touched, isSubmitting }) => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Name *
                  </label>
                  <Field
                    name="name"
                    className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                    placeholder="Media name"
                  />
                  {errors.name && touched.name && (
                    <div className="text-red-600 text-xs mt-1">
                      {errors.name}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Type *
                  </label>
                  <Field
                    as="select"
                    name="type"
                    className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                  >
                    {mediaTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Field>
                  {errors.type && touched.type && (
                    <div className="text-red-600 text-xs mt-1">
                      {errors.type}
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Media Upload (Primary) *
                </label>
                <MediaUpload
                  onUpload={(url) => setFieldValue("url", url)}
                  currentUrl={values.url}
                  accept={["image/*", "video/*"]}
                  maxSize={10 * 1024 * 1024}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Drag & drop or click to upload media files. Supports images
                  and videos up to 10MB.
                </p>
                {errors.url && touched.url && (
                  <div className="text-red-600 text-xs mt-1">{errors.url}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Direct URL (Alternative)
                </label>
                <Field
                  name="url"
                  className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                  placeholder="Or enter direct URL: /src/assets/images/example.png or https://..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Uploader *
                  </label>
                  <Field
                    name="uploader"
                    className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                    placeholder="Uploader email"
                  />
                  {errors.uploader && touched.uploader && (
                    <div className="text-red-600 text-xs mt-1">
                      {errors.uploader}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Status *
                  </label>
                  <Field
                    as="select"
                    name="status"
                    className="w-full px-3 py-2 rounded border border-input bg-background text-sm"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Field>
                  {errors.status && touched.status && (
                    <div className="text-red-600 text-xs mt-1">
                      {errors.status}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Field
                  type="checkbox"
                  name="reported"
                  id="media-reported"
                  className="rounded border-gray-300"
                />
                <label htmlFor="media-reported" className="text-sm font-medium">
                  Mark as reported
                </label>
              </div>
              {values.url && (
                <div className="border rounded-lg p-4 bg-muted/50">
                  <h4 className="text-sm font-medium mb-2">Media Preview</h4>
                  <div className="w-full aspect-video rounded overflow-hidden border bg-muted flex items-center justify-center">
                    {values.type.startsWith("image/") ? (
                      <img
                        src={values.url}
                        alt="Media preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "/src/assets/images/test.jpg";
                        }}
                      />
                    ) : (
                      <video
                        src={values.url}
                        className="w-full h-full object-cover"
                        controls
                        onError={(e) => {
                          e.currentTarget.src = "/src/assets/videos/about.mp4";
                        }}
                      />
                    )}
                  </div>
                </div>
              )}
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

export default MediaForm;
