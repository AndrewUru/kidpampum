# Checklist legal antes de publicar

Las páginas incluidas en este repositorio son una base técnica e informativa
adaptada al funcionamiento actual de KidPamPum. No sustituyen una revisión
jurídica del negocio, sus contratos ni sus procedimientos internos.

## Datos del titular

- [ ] Confirmar que **Fredy Plata** es el nombre legal completo del responsable.
- [ ] Confirmar que `Carrer de Gibraltar, 33, L'Eixample, 46004 València` es el
  domicilio profesional que debe publicarse.
- [ ] Incorporar el NIF/NIE del titular y, si corresponde, los datos registrales
  exigidos por el artículo 10 de la LSSI.
- [ ] Confirmar el correo y teléfono destinados a privacidad y reclamaciones.

Los datos visibles se centralizan en `constants/legal.ts` para evitar
inconsistencias entre páginas y pie de página.

## Tratamiento de datos de menores

- [ ] Conservar fuera de la plataforma el documento que acredita la identidad y
  capacidad de la madre, padre o tutor, junto con la autorización aplicable.
- [ ] Facilitar al menor un resumen de privacidad adecuado a su edad antes del
  alta.
- [ ] Usar un consentimiento independiente para fotografías, vídeos, audios,
  testimonios o trabajos que se pretendan publicar.
- [ ] Definir un proceso verificable para retirar autorizaciones y tramitar los
  derechos de acceso, rectificación, supresión, oposición, limitación y
  portabilidad.
- [ ] Definir y documentar los plazos concretos de borrado o bloqueo al terminar
  una matrícula.

Al crear una cuenta, el administrador debe confirmar que entregó la información
de privacidad. Para menores se registran en `app_metadata` la versión informada,
la fecha, el administrador que realizó el alta y los datos del tutor. Este
registro apoya la trazabilidad, pero no reemplaza la documentación acreditativa.

## Seguridad y proveedores

- [ ] Revisar las políticas RLS de Supabase para garantizar que cada estudiante
  solo puede consultar sus propias filas y que solo el docente autorizado puede
  acceder a datos de terceros.
- [ ] Formalizar los acuerdos de encargado de tratamiento con Supabase, Vercel y
  cualquier otro proveedor que procese datos personales.
- [ ] Confirmar las regiones de alojamiento y documentar las garantías de las
  transferencias internacionales.
- [ ] Revisar periódicamente usuarios administradores, credenciales, registros de
  acceso y procedimiento de respuesta ante brechas.
- [ ] Evitar incluir datos sensibles o información innecesaria en notas y campos
  libres.

## Cookies y contenido externo

- [ ] Repetir un inventario de cookies en producción después de cada incorporación
  de analítica, vídeo, chat, publicidad o contenido incrustado.
- [ ] Comprobar que Google Maps no realiza solicitudes antes de aceptar contenido
  externo y que “Rechazar” mantiene disponible el resto de la web.
- [ ] Mantener la tabla de cookies actualizada si Google o Supabase cambian nombres,
  finalidades o duraciones.

## Revisión final

- [ ] Validar los textos, contratos, tarifas y política de cancelación con un
  profesional jurídico familiarizado con educación, consumo y protección de
  menores en España.
- [ ] Registrar la fecha y versión de cada política publicada y comunicar cambios
  relevantes a las familias.
