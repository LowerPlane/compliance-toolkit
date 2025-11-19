import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { policiesApi, Policy, PolicyVersion } from '../api/policies'

function PolicyDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [policy, setPolicy] = useState<Policy | null>(null)
  const [versions, setVersions] = useState<PolicyVersion[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [showVersions, setShowVersions] = useState(false)
  const [editForm, setEditForm] = useState({
    name: '',
    content: '',
    category: '',
    status: 'draft' as 'active' | 'draft' | 'archived',
  })

  useEffect(() => {
    if (id) {
      fetchPolicy()
      fetchVersions()
    }
  }, [id])

  const fetchPolicy = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await policiesApi.getById(id!)
      setPolicy(data)
      setEditForm({
        name: data.name,
        content: data.content,
        category: data.category,
        status: data.status,
      })
    } catch (err) {
      setError('Failed to load policy. Please try again.')
      console.error('Error fetching policy:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchVersions = async () => {
    try {
      const data = await policiesApi.getVersions(id!)
      setVersions(data)
    } catch (err) {
      console.error('Error fetching versions:', err)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      const updated = await policiesApi.update(id!, editForm)
      setPolicy(updated)
      setIsEditing(false)
      fetchVersions()
    } catch (err) {
      setError('Failed to save policy. Please try again.')
      console.error('Error saving policy:', err)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${policy?.name}"?`)) {
      try {
        await policiesApi.delete(id!)
        navigate('/policies')
      } catch (err) {
        setError('Failed to delete policy. Please try again.')
        console.error('Error deleting policy:', err)
      }
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      case 'archived':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const categories = [
    'Security',
    'Privacy',
    'Compliance',
    'Data Protection',
    'Access Control',
    'Incident Response',
    'Business Continuity',
    'Other',
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading policy...</span>
      </div>
    )
  }

  if (!policy) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Policy not found</h3>
        <p className="mt-2 text-gray-600">
          The policy you're looking for doesn't exist or has been deleted.
        </p>
        <button
          onClick={() => navigate('/policies')}
          className="mt-4 btn btn-primary"
        >
          Back to Policies
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => navigate('/policies')}
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <svg
            className="w-5 h-5 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Policies
        </button>

        <div className="flex items-center space-x-2">
          {!isEditing && (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-secondary"
              >
                Edit
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-red-400 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-red-700">{error}</span>
          </div>
        </div>
      )}

      {/* Policy Content */}
      <div className="card">
        {isEditing ? (
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="label">
                Policy Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={editForm.name}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="category" className="label">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={editForm.category}
                  onChange={handleChange}
                  className="input"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="status" className="label">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={editForm.status}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="content" className="label">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                value={editForm.content}
                onChange={handleChange}
                rows={15}
                className="input font-mono text-sm"
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4 border-t">
              <button
                onClick={() => {
                  setIsEditing(false)
                  setEditForm({
                    name: policy.name,
                    content: policy.content,
                    category: policy.category,
                    status: policy.status,
                  })
                }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn btn-primary flex items-center"
              >
                {saving && (
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                )}
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{policy.name}</h1>
                <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(
                      policy.status
                    )}`}
                  >
                    {policy.status}
                  </span>
                  <span>{policy.category}</span>
                </div>
              </div>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Created:</span>
                <span className="ml-2 text-gray-900">
                  {formatDate(policy.createdAt)}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Last Updated:</span>
                <span className="ml-2 text-gray-900">
                  {formatDate(policy.updatedAt)}
                </span>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Policy Content
              </h2>
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded-md text-sm font-mono">
                  {policy.content}
                </pre>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Version History */}
      {!isEditing && versions.length > 0 && (
        <div className="mt-6 card">
          <button
            onClick={() => setShowVersions(!showVersions)}
            className="w-full flex items-center justify-between text-left"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              Version History ({versions.length})
            </h2>
            <svg
              className={`w-5 h-5 text-gray-500 transition-transform ${
                showVersions ? 'transform rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {showVersions && (
            <div className="mt-4 space-y-4">
              {versions.map((version) => (
                <div
                  key={version.version}
                  className="border rounded-md p-4 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">
                      Version {version.version}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(version.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Modified by {version.createdBy}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PolicyDetail
