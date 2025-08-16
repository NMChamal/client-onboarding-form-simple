import OnboardingForm from "@/components/OnboardingForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center py-16 px-4">
      <div className="w-full">
        <h1 className="text-4xl font-bold text-center mb-10">
          Client Onboarding
        </h1>
        <OnboardingForm />
      </div>
    </main>
  );
}
