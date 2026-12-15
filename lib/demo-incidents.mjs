export const demoIncidentKey = 'alerta_demo_incidents_v1'

export function readDemoIncidents(storage) {
  try {
    const data = JSON.parse(storage.getItem(demoIncidentKey) ?? '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export function writeDemoIncident(storage, incident) {
  const previous = readDemoIncidents(storage)
  const next = [incident, ...previous.filter((item) => item?.incidentId !== incident.incidentId)]
  storage.setItem(demoIncidentKey, JSON.stringify(next))
  return next
}
