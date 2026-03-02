// src/services/sessionsApi.ts
import axios from 'axios'

const API_BASE_URL = 'http://your-api-url.com/api'

export const fetchSessions = async () => {
  const response = await axios.get(`${API_BASE_URL}/sessions`)

  return response.data
}

export const fetchDocuments = async () => {
  const response = await axios.get(`${API_BASE_URL}/documents`)

  return response.data
}

export const fetchDepots = async () => {
  const response = await axios.get(`${API_BASE_URL}/depots`)

  return response.data
}

export const createSession = async (sessionData: any) => {
  const response = await axios.post(`${API_BASE_URL}/sessions`, sessionData)

  return response.data
}

export const deleteSession = async (sessionId: string) => {
  await axios.delete(`${API_BASE_URL}/sessions/${sessionId}`)
}
