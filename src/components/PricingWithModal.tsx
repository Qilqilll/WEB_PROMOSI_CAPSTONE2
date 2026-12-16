"use client";

import { useState } from "react";
import PricingSection from "@/components/sections/PricingSection";
import PaymentModal, { PricingPlan } from "@/components/PaymentModal";

export default function PricingWithModal() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <>
      <PricingSection onSelectPlan={handleSelectPlan} />
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plan={selectedPlan}
      />
    </>
  );
}
