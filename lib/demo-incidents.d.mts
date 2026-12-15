import type { Incident } from '../hooks/use-websocket'

export const demoIncidentKey: string
export function readDemoIncidents(storage: Storage): Incident[]
export function writeDemoIncident(storage: Storage, incident: Incident): Incident[]
