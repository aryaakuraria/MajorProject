import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'

const Applicants = () => {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/application/${id}/applicants`,
          { withCredentials: true }
        )
        if (res.data.success) setJob(res.data.job)
      } catch (err) {
        console.error('Failed to fetch applicants:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchApplicants()
  }, [id])

  const handleStatusUpdate = async (applicationId, status) => {
    setUpdatingId(applicationId)
    try {
      const res = await axios.post(
        `http://localhost:3000/api/v1/application/status/${applicationId}/update`,
        { status },
        { withCredentials: true }
      )
      if (res.data.success) {
        setJob((prev) => ({
          ...prev,
          applications: prev.applications.map((app) =>
            app._id === applicationId ? { ...app, status } : app
          )
        }))
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading)
    return <div className="text-center mt-20 text-gray-500">Loading...</div>

  if (!job)
    return <div className="text-center mt-20 text-gray-500">Job not found</div>

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {job.title} — Applicants
          </h1>
          <p className="text-gray-500 mt-1">
            {job.applications?.length || 0} total applicant
            {job.applications?.length !== 1 ? 's' : ''}
          </p>
        </div>

        {job.applications?.length === 0 ? (
          <div className="bg-white p-10 rounded-lg shadow-md text-center">
            <p className="text-gray-400">No applicants yet for this job</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md border overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Phone</th>
                  <th className="px-6 py-3 text-left">Resume</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {job.applications.map((app) => (
                  <tr
                    key={app._id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-medium">
                      {app.applicant?.fullname}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {app.applicant?.email}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {app.applicant?.phoneNumber}
                    </td>

                    <td className="px-6 py-4">
                      {app.applicant?.profile?.resume ? (
                        <a
                          href={app.applicant.profile.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="text-purple-600 hover:underline text-sm"
                        >
                          {app.applicant.profile.resumeOriginalName ||
                            'View Resume'}
                        </a>
                      ) : (
                        <span className="text-gray-400 text-sm">
                          No resume
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          app.status === 'accepted'
                            ? 'bg-green-100 text-green-700'
                            : app.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {app.status
                          ? app.status.charAt(0).toUpperCase() +
                            app.status.slice(1)
                          : 'Pending'}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          disabled={
                            updatingId === app._id ||
                            app.status === 'accepted'
                          }
                          onClick={() =>
                            handleStatusUpdate(app._id, 'accepted')
                          }
                          className="bg-green-500 text-white px-3 py-1 rounded text-sm disabled:opacity-40"
                        >
                          Accept
                        </button>

                        <button
                          disabled={
                            updatingId === app._id ||
                            app.status === 'pending'
                          }
                          onClick={() =>
                            handleStatusUpdate(app._id, 'pending')
                          }
                          className="bg-yellow-500 text-white px-3 py-1 rounded text-sm disabled:opacity-40"
                        >
                          Pending
                        </button>

                        <button
                          disabled={
                            updatingId === app._id ||
                            app.status === 'rejected'
                          }
                          onClick={() =>
                            handleStatusUpdate(app._id, 'rejected')
                          }
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm disabled:opacity-40"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Applicants