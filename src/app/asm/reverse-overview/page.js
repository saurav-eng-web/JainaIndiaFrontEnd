"use client";

import ChallanOverview from "@/components/logistic/ChallanOverview";

// ASM: all ASCs mapped to the logged in ASM
export default function AsmChallanOverviewPage() {
  return (
    <ChallanOverview
      title="Challan/Docket Overview"
      rolesAllowed={["asm"]}
      reverseEndpoint="AsmReverseDashboard/process"
      forwardEndpoint="AsmForwardDashboard/process"
    />
  );
}
