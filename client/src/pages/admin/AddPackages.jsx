
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const AddPackages = () => {
  const [formData, setFormData] = useState({
    packageName: "",
    packageDescription: "",
    packageDestination: "",
    packageDays: 1,
    packageNights: 1,
    packageAccommodation: "",
    packageTransportation: "",
    packageMeals: "",
    packageActivities: "",
    packagePrice: 500,
    packageDiscountPrice: 0,
    packageOffer: false,
    packageImages: [],
  });

  const [loading, setLoading] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Handle text, number and checkbox inputs
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  // Handle image selection
  const handleFile = (e) => {
    const files = Array.from(e.target.files || []);

    setFormData((prev) => ({
      ...prev,
      packageImages: files,
    }));

    // Reset the file input so the same files can be selected again
    e.target.value = "";
  };

  // Generate and clean up image previews
  useEffect(() => {
    const previews = formData.packageImages.map((file) =>
      URL.createObjectURL(file)
    );

    setImagePreviews(previews);

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [formData.packageImages]);

  // Submit new package
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.packageName.trim() ||
      !formData.packageDescription.trim() ||
      !formData.packageDestination.trim() ||
      !formData.packageAccommodation.trim() ||
      !formData.packageTransportation ||
      !formData.packageMeals.trim() ||
      !formData.packageActivities.trim()
    ) {
      toast.error("All fields are required!");
      return;
    }

    if (formData.packageImages.length === 0) {
      toast.error("You must upload at least 1 image");
      return;
    }

    if (formData.packageDays < 1 || formData.packageNights < 0) {
      toast.error("Enter valid days and nights!");
      return;
    }

    if (formData.packagePrice < 500) {
      toast.error("Price should be at least 500!");
      return;
    }

    if (
      formData.packageOffer &&
      (formData.packageDiscountPrice <= 0 ||
        formData.packageDiscountPrice >= formData.packagePrice)
    ) {
      toast.error("Discount price must be less than regular price!");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("packageName", formData.packageName);
      data.append("packageDescription", formData.packageDescription);
      data.append("packageDestination", formData.packageDestination);
      data.append("packageDays", formData.packageDays);
      data.append("packageNights", formData.packageNights);
      data.append("packageAccommodation", formData.packageAccommodation);
      data.append("packageTransportation", formData.packageTransportation);
      data.append("packageMeals", formData.packageMeals);
      data.append("packageActivities", formData.packageActivities);
      data.append("packagePrice", formData.packagePrice);
      data.append("packageDiscountPrice", formData.packageDiscountPrice);
      data.append("packageOffer", formData.packageOffer);

      formData.packageImages.forEach((image) => {
        data.append("packageImages", image);
      });

      const res = await axios.post(
        "http://localhost:8000/api/package/create-package",
        data,
        {
          withCredentials: true,
        }
      );

      if (!res.data.success) {
        toast.error(res.data.message || "Package creation failed!");
        return;
      }

      toast.success(res.data.message || "Package created successfully!");

      // Reset form after successful creation
      setFormData({
        packageName: "",
        packageDescription: "",
        packageDestination: "",
        packageDays: 1,
        packageNights: 1,
        packageAccommodation: "",
        packageTransportation: "",
        packageMeals: "",
        packageActivities: "",
        packagePrice: 500,
        packageDiscountPrice: 0,
        packageOffer: false,
        packageImages: [],
      });

      setImagePreviews([]);
    } catch (err) {
      console.error("Submit error:", err);

      toast.error(
        err.response?.data?.message ||
          "Something went wrong. Please try again!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 w-full min-h-screen flex items-center justify-center bg-[#EB662B] text-white rounded-lg">
      <div className="w-[95%] md:w-[90%] lg:w-[80%] mx-auto flex flex-col gap-6 rounded-xl shadow-xl py-8">

        <h1 className="text-center text-lg font-semibold md:text-3xl md:font-bold">
          Add <span>Package</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-5 items-center justify-center px-4">
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-4"
          >

            <div className="flex flex-col">
              <label htmlFor="packageName">Name:</label>
              <input
                type="text"
                id="packageName"
                value={formData.packageName}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageDescription">Description:</label>
              <textarea
                id="packageDescription"
                value={formData.packageDescription}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none resize-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageDestination">Destination:</label>
              <input
                type="text"
                id="packageDestination"
                value={formData.packageDestination}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                required
              />
            </div>

            <div className="flex gap-3">
              <div className="flex flex-col w-full">
                <label htmlFor="packageDays">Days:</label>
                <input
                  type="number"
                  min="1"
                  id="packageDays"
                  value={formData.packageDays}
                  onChange={handleChange}
                  className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                  required
                />
              </div>

              <div className="flex flex-col w-full">
                <label htmlFor="packageNights">Nights:</label>
                <input
                  type="number"
                  min="0"
                  id="packageNights"
                  value={formData.packageNights}
                  onChange={handleChange}
                  className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageAccommodation">Accommodation:</label>
              <textarea
                id="packageAccommodation"
                value={formData.packageAccommodation}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none resize-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageTransportation">Transportation:</label>
              <select
                id="packageTransportation"
                value={formData.packageTransportation}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                required
              >
                <option value="">Select</option>
                <option value="Flight">Flight</option>
                <option value="Train">Train</option>
                <option value="Boat">Boat</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageMeals">Meals:</label>
              <textarea
                id="packageMeals"
                value={formData.packageMeals}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none resize-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="packageActivities">Activities:</label>
              <textarea
                id="packageActivities"
                value={formData.packageActivities}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none resize-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="packagePrice">Price:</label>
              <input
                type="number"
                min="500"
                id="packagePrice"
                value={formData.packagePrice}
                onChange={handleChange}
                className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="packageOffer">Offer:</label>
              <input
                type="checkbox"
                id="packageOffer"
                checked={formData.packageOffer}
                onChange={handleChange}
                className="w-4 h-4"
              />
            </div>

            {formData.packageOffer && (
              <div className="flex flex-col">
                <label htmlFor="packageDiscountPrice">Discount Price:</label>
                <input
                  type="number"
                  min="1"
                  id="packageDiscountPrice"
                  value={formData.packageDiscountPrice}
                  onChange={handleChange}
                  className="p-2 border rounded bg-gray-200 text-gray-800 outline-none"
                  required
                />
              </div>
            )}

            {/* Image Upload */}
            <div>
              <label className="text-sm font-medium mb-2">
                Upload Images
              </label>

              <div className="relative flex items-center justify-center w-full cursor-pointer bg-white border-2 border-dashed border-gray-300 rounded-lg p-6 hover:bg-gray-50 transition">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFile}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />

                <span className="text-gray-500">
                  Click to select images
                </span>
              </div>

              {/* Image Preview */}
              {imagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {imagePreviews.map((imageUrl, index) => (
                    <div
                      key={index}
                      className="relative w-full aspect-square border border-gray-300 rounded overflow-hidden"
                    >
                      <img
                        src={imageUrl}
                        alt={`Preview ${index + 1}`}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="text-white p-3 rounded bg-black hover:opacity-95 disabled:opacity-70 mt-2"
            >
              {loading ? "Creating Package..." : "Create New Package"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPackages;
