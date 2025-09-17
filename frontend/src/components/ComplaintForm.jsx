import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { Toaster, toast } from "react-hot-toast";
import localitiesData from "../assets/gorakhpurLocalities.json";
import Navbar from "./Navbar"; // ✅ Import Navbar

// Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  address: yup.string().required("Address is required"),
  mobileNo: yup
    .string()
    .required("Mobile number is required")
    .matches(/^\d{10}$/, "Mobile number must be 10 digits"),
  email: yup.string().email("Invalid email").required("Email is required"),
  locality: yup.string().required("Locality is required"),
  subject: yup.string().required("Subject is required"),
  description: yup.string().required("Description is required"),
});

const ComplaintForm = () => {
  const gorakhpurLocalities = localitiesData.Gorakhpur;
  const [selectedLocality, setSelectedLocality] = useState(""); // ✅ Needed for Navbar locality

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();
      for (const key in data) formData.append(key, data[key]);
      if (image) formData.append("imagefile", image);

      const response = await axios.post(
  `${import.meta.env.VITE_API_BASE_URL}/api/complaints`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success(response.data.message);
      reset();
      setImage(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error submitting complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="sticky top-0 z-50 bg-black">
        <Navbar
          selectedLocality={selectedLocality}
          setSelectedLocality={setSelectedLocality}
          gorakhpurLocalities={gorakhpurLocalities}
        />
      </div>

      <div className="min-h-screen bg-gray-900 flex flex-col items-center py-12 text-gray-100">
        <Toaster position="top-right" reverseOrder={false} />

        <h1 className="text-4xl font-bold text-yellow-400 mb-10 text-center">
          Register a Complaint
        </h1>

        <div className="bg-gray-800 p-10 rounded-3xl shadow-2xl w-full max-w-4xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Two-column grid for related fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-semibold">Name</label>
                <input
                  type="text"
                  {...register("name")}
                  className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block mb-2 font-semibold">Mobile No</label>
                <input
                  type="text"
                  {...register("mobileNo")}
                  className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
                />
                {errors.mobileNo && (
                  <p className="text-red-500 text-sm mt-1">{errors.mobileNo.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  {...register("email")}
                  className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block mb-2 font-semibold">Locality</label>
                <select
                  {...register("locality")}
                  className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your locality
                  </option>
                  {gorakhpurLocalities.map((loc, index) => (
                    <option key={index} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                {errors.locality && (
                  <p className="text-red-500 text-sm mt-1">{errors.locality.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold">Address</label>
              <input
                type="text"
                {...register("address")}
                className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-semibold">Subject</label>
              <input
                type="text"
                {...register("subject")}
                className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-semibold">Description</label>
              <textarea
                {...register("description")}
                rows={3}
                className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none transition"
              ></textarea>
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block mb-2 font-semibold">
                Upload any supporting Image (optional)
              </label>
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                className="text-sm text-gray-300"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-4 bg-yellow-600 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg shadow-lg transition-all duration-300"
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ComplaintForm;
