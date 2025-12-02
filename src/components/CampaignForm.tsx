import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/Card";
import { X, Upload, Eye, EyeOff } from "lucide-react";
import { Campaign, CampaignStatus } from "@utils/mockCampaigns";
import toast from "react-hot-toast";
import MediaUpload from "./MediaUpload";

interface CampaignFormProps {
  campaign?: Campaign;
  onSubmit: (values: Omit<Campaign, "id" | "createdAt" | "status">) => void;
  onCancel: () => void;
  mode: "create" | "edit";
}

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Campaign name must be at least 3 characters")
    .max(100, "Campaign name must be less than 100 characters")
    .required("Campaign name is required"),
  advertiser: Yup.string()
    .email("Invalid email address")
    .required("Advertiser email is required"),
  targeting: Yup.object({
    geo: Yup.string().required("Geographic targeting is required"),
    language: Yup.string().required("Language targeting is required"),
    vehicleType: Yup.string().required("Vehicle type targeting is required"),
    time: Yup.string().required("Time targeting is required"),
  }),
  budget: Yup.number()
    .min(100, "Budget must be at least $100")
    .max(100000, "Budget must be less than $100,000")
    .required("Budget is required"),
  duration: Yup.string().required("Duration is required"),
  mediaUrl: Yup.string().required("Media URL is required"),
});

const geoOptions = [
  { value: "UAE", label: "UAE" },
  { value: "KSA", label: "Saudi Arabia" },
  { value: "Qatar", label: "Qatar" },
  { value: "Kuwait", label: "Kuwait" },
  { value: "Bahrain", label: "Bahrain" },
  { value: "Oman", label: "Oman" },
];

const languageOptions = [
  { value: "English", label: "English" },
  { value: "Arabic", label: "Arabic" },
  { value: "Both", label: "Both" },
];

const vehicleTypeOptions = [
  { value: "Sedan", label: "Sedan" },
  { value: "SUV", label: "SUV" },
  { value: "Hatchback", label: "Hatchback" },
  { value: "Luxury", label: "Luxury" },
  { value: "All", label: "All Types" },
];

const timeOptions = [
  { value: "08:00-20:00", label: "Day (8 AM - 8 PM)" },
  { value: "18:00-02:00", label: "Evening (6 PM - 2 AM)" },
  { value: "10:00-22:00", label: "Extended (10 AM - 10 PM)" },
  { value: "00:00-24:00", label: "24/7" },
];

const CampaignForm: React.FC<CampaignFormProps> = ({
  campaign,
  onSubmit,
  onCancel,
  mode,
}) => {
  const [showPreview, setShowPreview] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  const initialValues = {
    name: campaign?.name || "",
    advertiser: campaign?.advertiser || "",
    targeting: {
      geo: campaign?.targeting.geo || "",
      language: campaign?.targeting.language || "",
      vehicleType: campaign?.targeting.vehicleType || "",
      time: campaign?.targeting.time || "",
    },
    budget: campaign?.budget || 1000,
    duration: campaign?.duration || "",
    mediaUrl: campaign?.mediaUrl || "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    onSubmit(values);
    toast.success(
      mode === "create"
        ? "Campaign created successfully!"
        : "Campaign updated successfully!"
    );
  };

  const handleMediaPreview = (url: string) => {
    setPreviewUrl(url);
    setShowPreview(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b p-6 flex items-center justify-between">
          <CardTitle className="text-xl">
            {mode === "create" ? "Create New Campaign" : "Edit Campaign"}
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCancel}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, setFieldValue, isSubmitting }) => (
              <Form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Basic Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Basic Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Campaign Name *
                        </label>
                        <Field
                          as={Input}
                          name="name"
                          placeholder="Enter campaign name"
                          hideHelper
                        />
                        <ErrorMessage
                          name="name"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Advertiser Email *
                        </label>
                        <Field
                          as={Input}
                          name="advertiser"
                          type="email"
                          placeholder="advertiser@example.com"
                          hideHelper
                        />
                        <ErrorMessage
                          name="advertiser"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Budget (USD) *
                        </label>
                        <Field
                          as={Input}
                          name="budget"
                          type="number"
                          min="100"
                          max="100000"
                          placeholder="5000"
                          hideHelper
                        />
                        <ErrorMessage
                          name="budget"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Duration *
                        </label>
                        <Field
                          as={Input}
                          name="duration"
                          placeholder="2024-04-01 to 2024-04-30"
                          hideHelper
                        />
                        <ErrorMessage
                          name="duration"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Targeting */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Targeting Rules</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Geographic Location *
                        </label>
                        <Field
                          as="select"
                          name="targeting.geo"
                          className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="">Select location</option>
                          {geoOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="targeting.geo"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Language *
                        </label>
                        <Field
                          as="select"
                          name="targeting.language"
                          className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="">Select language</option>
                          {languageOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="targeting.language"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Vehicle Type *
                        </label>
                        <Field
                          as="select"
                          name="targeting.vehicleType"
                          className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="">Select vehicle type</option>
                          {vehicleTypeOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="targeting.vehicleType"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Time Window *
                        </label>
                        <Field
                          as="select"
                          name="targeting.time"
                          className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="">Select time window</option>
                          {timeOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="targeting.time"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Media Upload */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Media</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Media Upload *
                      </label>
                      <MediaUpload
                        onUpload={(url) => setFieldValue("mediaUrl", url)}
                        currentUrl={values.mediaUrl}
                      />
                      <ErrorMessage
                        name="mediaUrl"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {values.mediaUrl && (
                      <div className="border rounded-lg p-4 bg-muted/50">
                        <h4 className="text-sm font-medium mb-2">
                          Media Preview
                        </h4>
                        <img
                          src={values.mediaUrl}
                          alt="Campaign media"
                          className="w-full h-32 object-cover rounded border"
                          onError={(e) => {
                            e.currentTarget.src = "/src/assets/images/test.jpg";
                          }}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Campaign Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Campaign Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Name:</span>{" "}
                        {values.name || "Not set"}
                      </div>
                      <div>
                        <span className="font-medium">Advertiser:</span>{" "}
                        {values.advertiser || "Not set"}
                      </div>
                      <div>
                        <span className="font-medium">Budget:</span> $
                        {values.budget?.toLocaleString() || "0"}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span>{" "}
                        {values.duration || "Not set"}
                      </div>
                      <div className="md:col-span-2">
                        <span className="font-medium">Targeting:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {values.targeting.geo && (
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                              {values.targeting.geo}
                            </span>
                          )}
                          {values.targeting.language && (
                            <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                              {values.targeting.language}
                            </span>
                          )}
                          {values.targeting.vehicleType && (
                            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                              {values.targeting.vehicleType}
                            </span>
                          )}
                          {values.targeting.time && (
                            <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                              {values.targeting.time}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                      ? "Saving..."
                      : mode === "create"
                      ? "Create Campaign"
                      : "Update Campaign"}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      {/* Media Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60">
          <div className="bg-background rounded-lg shadow-lg max-w-2xl w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPreview(false)}
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4">Media Preview</h3>
            <img
              src={previewUrl}
              alt="Media preview"
              className="w-full h-64 object-contain rounded border"
              onError={(e) => {
                e.currentTarget.src = "/src/assets/images/test.jpg";
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignForm;
