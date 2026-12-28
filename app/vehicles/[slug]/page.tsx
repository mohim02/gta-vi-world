import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { cars } from "@/data/vehicles/cars";
import { motorcycles } from "@/data/vehicles/motorcycles";
import { boats } from "@/data/vehicles/boats";
import { aircraft } from "@/data/vehicles/aircraft";
import { ArrowLeft, Car, ShieldCheck } from "lucide-react";

const allVehicles = [
  ...cars.map((vehicle) => ({ ...vehicle, type: "Car" })),
  ...motorcycles.map((vehicle) => ({
    ...vehicle,
    type: "Motorcycle",
  })),
  ...boats.map((vehicle) => ({ ...vehicle, type: "Boat" })),
  ...aircraft.map((vehicle) => ({
    ...vehicle,
    type: "Aircraft",
  })),
];

export function generateStaticParams() {
  const params = allVehicles.map((vehicle) => ({
    slug: vehicle.id,
  }));

  return params.length > 0
    ? params
    : [{ slug: "__vehicle-placeholder__" }];
}
async function VehicleDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = allVehicles.find((item) => item.id === slug);

  if (!vehicle) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-8">
      <Link
        href="/vehicles"
        className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300"
      >
        <ArrowLeft size={17} />
        Back to Vehicles
      </Link>

      <section className="mt-8 overflow-hidden rounded-3xl border border-purple-500/20 bg-[var(--card)] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-purple-500/10 px-4 py-2 text-xs font-bold text-purple-400">
            {vehicle.type}
          </span>

          {vehicle.verified && (
            <span className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-2 text-xs font-bold text-green-500">
              <ShieldCheck size={15} />
              Verified
            </span>
          )}
        </div>

        <div className="mt-10 flex h-24 w-24 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
          <Car size={48} />
        </div>

        <h1 className="mt-7 text-3xl font-black text-[var(--foreground)] sm:text-5xl">
          {vehicle.name}
        </h1>

        <p className="mt-4 text-sm text-slate-400">
          Manufacturer: {vehicle.manufacturer || "Unknown"}
        </p>

        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">
          {vehicle.description}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-purple-500/15 p-5">
            <span className="text-xs font-bold text-slate-500">
              CATEGORY
            </span>
            <p className="mt-2 font-bold capitalize text-[var(--foreground)]">
              {vehicle.category.replaceAll("-", " ")}
            </p>
          </div>

          <div className="rounded-xl border border-purple-500/15 p-5">
            <span className="text-xs font-bold text-slate-500">
              INFORMATION STATUS
            </span>
            <p className="mt-2 font-bold text-[var(--foreground)]">
              {vehicle.verified ? "Verified information" : "Unverified"}
            </p>
          </div>
        </div>
      </section>

      <p className="mt-8 text-xs leading-6 text-slate-500">
        Vehicle information is subject to updates as reliable GTA VI
        information becomes available.
      </p>
    </main>
  );
}

export default function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <Suspense
        fallback={
          <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-20 text-center">
            <p className="text-sm text-slate-400">
              Loading vehicle details...
            </p>
          </main>
        }
      >
        <VehicleDetailContent params={params} />
      </Suspense>

      <Footer />
      <BackToTop />
    </div>
  );
}