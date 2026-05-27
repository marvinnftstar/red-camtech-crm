import Image from "next/image";
import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="grid w-full max-w-md gap-6">
        <div className="flex flex-col items-center text-center">
          <Image src="/Redcamtech Logo.png" alt="Red Camtech logo" width={76} height={76} className="rounded-lg bg-white object-contain p-2 shadow-sm" />
          <h1 className="mt-4 text-2xl font-semibold text-slate-950">Red Camtech CRM</h1>
        </div>
        <AuthForm />
      </section>
    </main>
  );
}
