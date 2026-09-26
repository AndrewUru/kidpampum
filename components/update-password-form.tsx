"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, ShieldCheck, AlertCircle } from "lucide-react";

export function UpdatePasswordForm({
                                      className,
                                      ...props
                                    }: React.ComponentPropsWithoutRef<"div">) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // 1. Controllo base: le password combaciano?
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden. ¡Inténtalo de nuevo!");
      return;
    }

    // 2. Controllo base: la password è abbastanza lunga? (Supabase di default richiede 6 caratteri)
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setIsLoading(true);
    const supabase = createClient();

    try {
      // 3. Aggiorniamo la password nel sistema di autenticazione di Supabase
      const { data: authData, error: authError } = await supabase.auth.updateUser({
        password
      });

      if (authError) throw authError;

      // Se l'aggiornamento è andato a buon fine, authData.user esisterà
      if (authData.user) {
        // 4. Spegniamo il flag nel profilo dello studente
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ must_change_password: false })
          .eq('id', authData.user.id);

        const { data: profile, error: roleError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', authData.user.id)
          .single();

        if (profileError) {
          console.error("Error updating profile flag:", profileError);
          // Anche se il flag fallisce, la password è cambiata. Per sicurezza mostriamo un errore.
          throw new Error("No pudimos actualizar tu perfil, avisa a tu profe.");
        }

        // 5. Tutto fatto! Mandiamo lo studente alla sua dashboard
        if (!roleError && profile.role) {
          if (profile.role == "teacher")
            router.push("/admin");
          else if (profile.role == "student")
            router.push("/estudiante");
          else {
            console.error("Role is badly defined", roleError)
            throw new Error("Hay un problema con tu rol, avisa a tu profe.")
          }
        }
      }

    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Ocurrió un error inesperado");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full max-w-md mx-auto", className)} {...props}>
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

        {/* Header Amichevole */}
        <div className="bg-orange-50 px-8 py-6 text-center border-b border-orange-100 relative overflow-hidden">
          <Lock className="absolute -top-4 -left-4 w-24 h-24 text-orange-100/50 rotate-12" />

          <h1 className="text-2xl font-extrabold text-orange-900 relative z-10">
            ¡Tu contraseña secreta!
          </h1>
          <p className="text-sm text-orange-700 mt-2 font-medium relative z-10">
            Como es tu primera vez aquí, elige una contraseña que solo tú conozcas.
          </p>
        </div>

        {/* Corpo del Form */}
        <div className="px-8 py-8">
          <form onSubmit={handleUpdatePassword} className="flex flex-col gap-5">

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-bold text-gray-700 ml-1">
                Nueva Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Escribe tu nueva contraseña..."
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 h-12 px-4 transition-all text-black"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-sm font-bold text-gray-700 ml-1">
                Repite la Contraseña
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Escríbela de nuevo para confirmar..."
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 h-12 px-4 transition-all text-black"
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
              className="w-full mt-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl h-12 text-base font-bold shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Guardando...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Guardar y Entrar a Clase
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}