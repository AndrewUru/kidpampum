"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle } from "lucide-react"; // Aggiungiamo qualche icona carina!
import { LEGAL_PATHS } from "@/constants/legal";

export function LoginForm({
                            className,
                            ...props
                          }: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      // 1. Facciamo il login standard di Supabase
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      // 2. Controlliamo i dati del profilo collegato a questo utente
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('must_change_password, role')
        .eq('id', authData.user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        // Fallback di sicurezza: se non trova il profilo, mandalo a una rotta protetta generica
        router.replace("/");
        return;
      }

      // 3. Lo snodo (Routing Logico)
      if (profile.must_change_password) {
        // Se è il primo login, obbligalo a cambiare password
        router.push("/cambiar-password");
      } else if (profile.role === 'teacher') {
        // Se è Fredy, mandalo al pannello di amministrazione
        router.push("/admin");
      } else {
        // Se è uno studente normale che ha già cambiato la password, vai alla dashboard
        router.push("/estudiante");
      }

    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Credenciales incorrectas");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full max-w-md mx-auto", className)} {...props}>
      {/* Card in stile KidPampum */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

        {/* Header colorato */}
        <div className="bg-indigo-50 px-8 py-6 text-center border-b border-indigo-100 relative overflow-hidden">

          <h1 className="text-2xl font-extrabold text-indigo-900 relative z-10">
            ¡Hola de nuevo!
          </h1>
          <p className="text-sm text-indigo-600/80 mt-1 font-medium relative z-10">
            Ingresa a tu portal musical
          </p>
        </div>

        {/* Corpo del Form */}
        <div className="px-8 py-8">
          <form onSubmit={handleLogin} className="flex flex-col gap-5">

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="estudiante@kidpampum.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 h-12 px-4 transition-all text-black"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between ml-1">
                <Label htmlFor="password" className="text-sm font-bold text-gray-700">
                  Contraseña
                </Label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  ¿La olvidaste?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 h-12 px-4 transition-all text-black"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 font-medium animate-in fade-in zoom-in-95">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white rounded-xl h-12 text-base font-bold shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Entrando...
                </span>
              ) : (
                "Entrar a clase"
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-xs leading-relaxed text-gray-500">
            Consulta los{" "}
            <Link href={LEGAL_PATHS.terms} className="font-semibold text-indigo-700 hover:underline">
              términos de uso
            </Link>{" "}
            y cómo protegemos los datos de estudiantes menores en nuestra{" "}
            <Link href={LEGAL_PATHS.privacy} className="font-semibold text-indigo-700 hover:underline">
              política de privacidad
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
