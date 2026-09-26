"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { Mail, Send, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";

export function ForgotPasswordForm({
                                     className,
                                     ...props
                                   }: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/cambiar-password`,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Ocurrió un error inesperado");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full max-w-md mx-auto", className)} {...props}>
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {success ? (
          /* Pantalla de Éxito */
          <div>
            <div className="bg-emerald-50 px-8 py-6 text-center border-b border-emerald-100 relative overflow-hidden">
              <CheckCircle2 className="absolute -top-4 -left-4 w-24 h-24 text-emerald-100/50 rotate-12" />

              <h1 className="text-2xl font-extrabold text-emerald-900 relative z-10">
                ¡Revisa tu correo!
              </h1>
              <p className="text-sm text-emerald-700 mt-2 font-medium relative z-10">
                Instrucciones enviadas correctamente
              </p>
            </div>

            <div className="px-8 py-8 text-center flex flex-col gap-6">
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Si tu correo electrónico está registrado en nuestro sistema, recibirás un mensaje con el enlace para restablecer tu contraseña.
              </p>

              <Link
                href="/auth/login"
                className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl h-12 flex items-center justify-center gap-2 transition-all text-sm border border-emerald-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver a Iniciar Sesión
              </Link>
            </div>
          </div>
        ) : (
          /* Formulario de Solicitud */
          <div>
            {/* Header Verde */}
            <div className="bg-emerald-50 px-8 py-6 text-center border-b border-emerald-100 relative overflow-hidden">
              <Mail className="absolute -top-4 -left-4 w-24 h-24 text-emerald-100/50 rotate-12" />

              <h1 className="text-2xl font-extrabold text-emerald-900 relative z-10">
                ¿Olvidaste tu contraseña?
              </h1>
              <p className="text-sm text-emerald-700 mt-2 font-medium relative z-10">
                Escribe tu correo y te enviaremos un enlace para restablecerla.
              </p>
            </div>

            {/* Cuerpo del Formulario */}
            <div className="px-8 py-8">
              <form onSubmit={handleForgotPassword} className="flex flex-col gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@ejemplo.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-emerald-500 h-12 px-4 transition-all text-black"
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
                  className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-xl h-12 text-base font-bold shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar correo de recuperación
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm font-medium text-gray-600">
                ¿Ya tienes una cuenta?{" "}
                <Link
                  href="/auth/login"
                  className="text-emerald-600 hover:text-emerald-700 font-bold underline underline-offset-4 transition-colors"
                >
                  Inicia sesión
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}