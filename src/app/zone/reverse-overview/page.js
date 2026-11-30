"use client";

import ChallanOverview from "@/components/logistic/ChallanOverview";

// ZONE: all ASCs of the logged in user's region
export default function ZoneChallanOverviewPage() {
  return (
    <ChallanOverview
      title="Challan/Docket Overview"
      rolesAllowed={["zone"]}
      reverseEndpoint="ZoneReverseDashboard/process"
      forwardEndpoint="ZoneForwardDashboard/process"
    />
  );
}
