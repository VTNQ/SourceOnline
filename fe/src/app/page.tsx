<<<<<<< HEAD
import { Libre_Baskerville, Plus_Jakarta_Sans } from "next/font/google";
import LoginForm from "@/components/login/LoginForm";
import NetworkGraphic from "@/components/login/NetworkGraphic";
import ChartsGraphic from "@/components/login/ChartsGraphic";
=======
import Sidebar from "@/components/(admin)/Sidebar";
import TopHeader from "@/components/(admin)/TopHeader";
import StatsRow from "@/components/(admin)/StatsRow";
import RevenueChart from "@/components/(admin)/RevenueChart";
import PopularCategories from "@/components/(admin)/PopularCategories";
import PendingSessions from "@/components/(admin)/PendingSessions";
import CourseQueue from "@/components/(admin)/CourseQueue";
import ScheduleConflicts from "@/components/(admin)/ScheduleConflicts";
import PlatformPerformance from "@/components/(admin)/PlatformPerformance";
>>>>>>> 2136b242d250185395569f9cde22b67e5a8e8c40

const display = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-login-display",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-login-body",
});

export const metadata = {
  title: "Sign In | LearnHub",
  description: "Sign in to continue your CRM course",
};

export default function LoginPage() {
  return (
    <div
      className={`${display.variable} ${body.variable} ${body.className} relative min-h-screen overflow-hidden`}
      style={{ backgroundColor: "#F5F5ED" }}
    >
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #D4C9B8 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Soft blobs */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#E8E2D4]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-[380px] w-[380px] rounded-full bg-[#EDE6D8]/80 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 -top-32 h-[300px] w-[300px] rounded-full bg-[#F0EAD8]/60 blur-3xl" />

      {/* Decorative graphics */}
      <div className="pointer-events-none absolute left-4 top-1/2 hidden w-[220px] -translate-y-1/2 opacity-90 lg:block xl:left-12 xl:w-[260px]">
        <NetworkGraphic />
      </div>
      <div className="pointer-events-none absolute right-4 top-1/2 hidden w-[200px] -translate-y-[48%] opacity-90 lg:block xl:right-12 xl:w-[240px]">
        <ChartsGraphic />
      </div>

      {/* Form */}
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <LoginForm />
      </main>
    </div>
  );
}
