import { cacheLife, cacheTag } from "next/cache";

export async function getDashboardStats() {
  "use cache";

  cacheLife("minutes");
  cacheTag("dashboard-stats");

  return [
    { id: "revenue", label: "Revenue", value: "Rp24,8jt" },
    { id: "users", label: "Users", value: "1.248" },
    { id: "reports", label: "Reports", value: "32" },
  ];
}
