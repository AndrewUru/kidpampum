// File: components/admin/AddStudentModal.tsx
'use client'

import { useState } from 'react'
import { addStudentAction } from '@/actions/student'
import Link from 'next/link'
import { LEGAL_PATHS } from '@/constants/legal'

interface AddStudentModalProps {
  isOpen: boolean
  onClose: () => void
}

const AddStudentModal = ({ isOpen, onClose }: AddStudentModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [birthDate, setBirthDate] = useState('')

  if (!isOpen) return null

  const isMinor = (() => {
    if (!birthDate) return false
    const birth = new Date(`${birthDate}T00:00:00`)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const hasNotHadBirthday =
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
    if (hasNotHadBirthday) age -= 1
    return age < 18
  })()

  // Usiamo FormData nativo di HTML per gestire i campi più facilmente
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    try {
      // Chiamiamo la Server Action
      const result = await addStudentAction(formData)

      if (!result.success) {
        throw new Error(result.error)
      }

      // Se ha successo, chiudiamo il modale
      onClose()

    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An error occurred while adding the student');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Add New Student</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">First Name</label>
              <input type="text" name="firstName" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Last Name</label>
              <input type="text" name="lastName" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Birth Date</label>
            <input
              type="date"
              name="birthDate"
              required
              max={new Date().toISOString().split('T')[0]}
              value={birthDate}
              onChange={(event) => setBirthDate(event.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
          </div>

          {isMinor && (
            <fieldset className="space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <legend className="px-2 text-sm font-bold text-indigo-900">
                Persona responsable del menor
              </legend>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Nombre y apellidos de la madre, padre o tutor
                </label>
                <input
                  type="text"
                  name="guardianName"
                  required
                  autoComplete="name"
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Correo de la persona responsable
                </label>
                <input
                  type="email"
                  name="guardianEmail"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </fieldset>
          )}

          <hr className="my-2 border-gray-100" />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input type="email" name="email" required className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input type="password" name="password" required minLength={6} autoComplete="new-password" className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 text-sm leading-relaxed text-gray-700">
            <input
              type="checkbox"
              name="privacyNoticeConfirmed"
              value="yes"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-green-600"
            />
            <span>
              Confirmo que he entregado la{' '}
              <Link
                href={LEGAL_PATHS.privacy}
                target="_blank"
                className="font-semibold text-indigo-700 underline"
              >
                información de privacidad
              </Link>{' '}
              a la persona interesada y, si es menor, que existe autorización
              documentada de su madre, padre o tutor para crear la cuenta.
            </span>
          </label>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddStudentModal;
