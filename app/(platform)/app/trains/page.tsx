import { redirect } from "next/navigation";

export default function TrainsPage() {
  // The trains page redirects to the dashboard which contains the split view
  redirect("/app/dashboard");
}
