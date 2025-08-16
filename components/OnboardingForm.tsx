"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { onboardingSchema, OnboardingFormData } from "@/lib/schema";
import { useState } from "react";

export default function OnboardingForm() {
  const [success, setSuccess] = useState<OnboardingFormData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      services: [],
    },
  });

  const onSubmit = async (data: OnboardingFormData) => {
    setError(null);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_ONBOARD_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSuccess(data);
      reset();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8 space-y-6"
    >
      {error && <div className="text-red-600 font-semibold">{error}</div>}
      {success && (
        <div className="bg-green-100 p-4 rounded text-green-800">
          <p className="font-semibold">Success! Submitted:</p>
          <pre className="text-sm mt-2">{JSON.stringify(success, null, 2)}</pre>
        </div>
      )}

      <div>
        <label className="block font-medium mb-1">Full Name</label>
        <input
          {...register("fullName")}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-red-500 text-sm mt-1">{errors.fullName?.message}</p>
      </div>

      <div>
        <label className="block font-medium mb-1">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
      </div>

      <div>
        <label className="block font-medium mb-1">Company Name</label>
        <input
          {...register("companyName")}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-red-500 text-sm mt-1">
          {errors.companyName?.message}
        </p>
      </div>

      <div>
        <label className="block font-medium mb-2">Services Interested In</label>
        <div className="grid grid-cols-2 gap-2">
          {["UI/UX", "Branding", "Web Dev", "Mobile App"].map((service) => (
            <label key={service} className="flex items-center">
              <input
                type="checkbox"
                value={service}
                {...register("services")}
                className="mr-2"
              />
              {service}
            </label>
          ))}
        </div>
        <p className="text-red-500 text-sm mt-1">{errors.services?.message}</p>
      </div>

      <div>
        <label className="block font-medium mb-1">Budget (USD)</label>
        <input
          type="number"
          {...register("budgetUsd", { valueAsNumber: true })}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-red-500 text-sm mt-1">{errors.budgetUsd?.message}</p>
      </div>

      <div>
        <label className="block font-medium mb-1">Project Start Date</label>
        <input
          type="date"
          {...register("projectStartDate")}
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-red-500 text-sm mt-1">
          {errors.projectStartDate?.message}
        </p>
      </div>

      <div>
        <label className="inline-flex items-center">
          <input
            type="checkbox"
            {...register("acceptTerms")}
            className="mr-2"
          />
          Accept Terms
        </label>
        <p className="text-red-500 text-sm mt-1">
          {errors.acceptTerms?.message}
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
