'use client'

import { QRCodeCanvas } from 'qrcode.react'
import { useEffect, useState } from 'react'

interface QRCodeModalProps {
  isOpen: boolean
  onClose: () => void
  studentId: string
  studentName: string
  studentSurname: string
}

const QRCodeModal = ({ isOpen, onClose, studentId, studentName, studentSurname }: QRCodeModalProps) => {
  const [qrUrl, setQrUrl] = useState('')

   useEffect(() => {
    if (typeof window !== 'undefined') {
      setQrUrl(`${window.location.origin}/estudiantes/${studentId}`)
    }
  }, [studentId])

  if (!isOpen) return null

  const downloadQR = () => {
    const canvas = document.getElementById('student-qr-code') as HTMLCanvasElement
    if (!canvas) return

    // Convertiamo il canvas in un'immagine PNG
    const pngUrl = canvas
      .toDataURL('image/png')
      .replace('image/png', 'image/octet-stream')

    // Creiamo un link temporaneo per forzare il download
    const downloadLink = document.createElement('a')
    downloadLink.href = pngUrl
    downloadLink.download = `QR_${studentName}_${studentSurname}.png`
    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">QR Code Estudiante</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="p-8 flex flex-col items-center justify-center space-y-6">
          <div className="text-center">
            <h3 className="font-bold text-lg text-gray-800">{studentName} {studentSurname}</h3>
            <p className="text-sm text-gray-500">Escanea para ver el perfil</p>
          </div>

          {/* Il componente che genera fisicamente il QR Code */}
          <div className="p-4 bg-white border-2 border-gray-100 rounded-xl shadow-sm">
            {qrUrl && (
              <QRCodeCanvas
                id="student-qr-code"
                value={qrUrl}
                size={200}
                bgColor={"#ffffff"}
                fgColor={"#000000"}
                level={"H"} // Alta correzione di errore
                includeMargin={false}
              />
            )}
          </div>

          <button
            onClick={downloadQR}
            className="w-full px-4 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Descargar QR
          </button>
        </div>
      </div>
    </div>
  )
}

export default QRCodeModal