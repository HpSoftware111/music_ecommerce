import { AppHeader } from "@/components/layout/header";
import { DealThresholdForm } from "@/components/deal-threshold-form";

export default function DealThresholdPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Deal Thresholds" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
        <div className="mx-auto w-full max-w-4xl">
          <DealThresholdForm />
        </div>
      </main>
    </div>
  );
}
