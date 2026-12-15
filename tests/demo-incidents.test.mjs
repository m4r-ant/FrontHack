import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoIncidentKey, readDemoIncidents, writeDemoIncident } from '../lib/demo-incidents.mjs'

test('un reporte de demo se conserva y puede cambiar de estado sin duplicarse', () => {
  const map = new Map()
  const storage = { getItem: (key) => map.get(key), setItem: (key, value) => map.set(key, value) }
  const report = { incidentId: 'demo-1', location: 'Laboratorio de prueba', status: 'pendiente' }
  assert.deepEqual(readDemoIncidents(storage), [])
  writeDemoIncident(storage, report)
  assert.deepEqual(readDemoIncidents(storage), [report])
  writeDemoIncident(storage, { ...report, status: 'en atención' })
  writeDemoIncident(storage, { ...report, status: 'resuelto' })
  assert.deepEqual(readDemoIncidents(storage), [{ ...report, status: 'resuelto' }])
  map.set(demoIncidentKey, 'corrupto')
  assert.deepEqual(readDemoIncidents(storage), [])
})
