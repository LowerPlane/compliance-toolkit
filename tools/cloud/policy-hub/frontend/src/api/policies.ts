import axios from 'axios'

const API_BASE_URL = 'http://localhost:3001/api'

export interface PolicyVersion {
  version: number
  content: string
  createdAt: string
  createdBy: string
}

export interface Policy {
  id: string
  name: string
  content: string
  category: string
  status: 'active' | 'draft' | 'archived'
  createdAt: string
  updatedAt: string
  createdBy: string
  versions?: PolicyVersion[]
}

export interface CreatePolicyData {
  name: string
  content: string
  category: string
  status?: 'active' | 'draft' | 'archived'
}

export interface UpdatePolicyData {
  name?: string
  content?: string
  category?: string
  status?: 'active' | 'draft' | 'archived'
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const policiesApi = {
  // Get all policies with optional filters
  async getAll(params?: {
    status?: string
    search?: string
    category?: string
  }): Promise<Policy[]> {
    const response = await api.get('/policies', { params })
    return response.data
  },

  // Get a single policy by ID
  async getById(id: string): Promise<Policy> {
    const response = await api.get(`/policies/${id}`)
    return response.data
  },

  // Create a new policy
  async create(data: CreatePolicyData): Promise<Policy> {
    const response = await api.post('/policies', data)
    return response.data
  },

  // Update an existing policy
  async update(id: string, data: UpdatePolicyData): Promise<Policy> {
    const response = await api.put(`/policies/${id}`, data)
    return response.data
  },

  // Delete a policy
  async delete(id: string): Promise<void> {
    await api.delete(`/policies/${id}`)
  },

  // Get policy version history
  async getVersions(id: string): Promise<PolicyVersion[]> {
    const response = await api.get(`/policies/${id}/versions`)
    return response.data
  },
}

export default policiesApi
