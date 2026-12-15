'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useWebSocket } from '@/hooks/use-websocket'
import { AlertCircle, MapPin, FileText, AlertTriangle } from 'lucide-react'

interface ReportFormProps {
  wsUrl: string
  reporter: string
}

export function ReportForm({ wsUrl, reporter }: ReportFormProps) {
  const { sendIncident, connected, demoMode } = useWebSocket(wsUrl)
  const [type, setType] = useState('infraestructura')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [urgency, setUrgency] = useState('medium')
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!location.trim() || !description.trim()) {
      setNotice({ ok: false, text: 'Completa la ubicación y la descripción.' })
      return
    }

    const result = sendIncident({
      type,
      location: location.trim(),
      description: description.trim(),
      urgency: urgency as 'low' | 'medium' | 'high',
      status: 'pendiente',
      timestamp: new Date().toISOString(),
      ...(demoMode ? { createdBy: reporter.trim().toLowerCase() } : {}),
    })
    if (!result) {
      setNotice({ ok: false, text: demoMode ? 'El navegador no pudo guardar el reporte.' : 'El canal está desconectado. Intenta nuevamente.' })
      return
    }
    setNotice({ ok: true, text: result === 'local' ? 'Reporte de prueba guardado en este navegador.' : 'Reporte enviado al canal de incidentes.' })
    setLocation('')
    setDescription('')

  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <FileText className="h-5 w-5" />
          Nuevo Reporte de Incidente
        </CardTitle>
        <CardDescription>
          Proporciona detalles sobre el incidente que deseas reportar
        </CardDescription>
      </CardHeader>

      <CardContent>
        {notice && <p className="mb-4" role={notice.ok ? 'status' : 'alert'}>{notice.text}</p>}
        {demoMode ? <p className="mb-4 text-sm text-muted-foreground">Demo local. Usa datos ficticios.</p> :
          !connected && <p className="mb-4 flex items-center gap-2 text-sm" role="status"><AlertTriangle size={16} /> Canal de incidentes desconectado.</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Tipo de Incidente</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="infraestructura">Infraestructura</option>
              <option value="emergencia">Emergencia</option>
              <option value="servicios">Servicios</option>
              <option value="seguridad">Seguridad</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Ubicación
            </label>
            <Input
              placeholder="Ej: Laboratorio A, Edificio 3"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-input border-border"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Descripción
            </label>
            <textarea
              placeholder="Describe el incidente en detalle..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Nivel de Urgencia
            </label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
            Enviar Reporte
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
