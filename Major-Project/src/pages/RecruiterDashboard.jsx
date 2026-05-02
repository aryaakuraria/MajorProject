import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchAdminJobs = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/v1/job/getAdminJobs', {
          withCredentials: true
        })
        if (res.data.success) setJobs(res.data.jobs)
      } catch (err) {
        console.error('Failed to fetch jobs:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchAdminJobs()
  }, [])

  if (loading) return <div className='text-center mt-20 text-gray-500'>Loading...</div>

  return (
    <div>
      <Navbar />
      <div className='max-w-6xl mx-auto px-4 py-10'>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-2xl font-bold text-gray-800'>My Posted Jobs</h1>
          <button
            onClick={() => navigate('/admin/postjob')}
            className='bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700'
          >
            + Post New Job
          </button>
        </div>

        {jobs.length === 0 ? (
          <div className='bg-white p-10 rounded-lg shadow-md text-center'>
            <p className='text-gray-400 mb-4'>No jobs posted yet</p>
            <button
              onClick={() => navigate('/admin/postjob')}
              className='bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700'
            >
              Post Your First Job
            </button>
          </div>
        ) : (
          <div className='bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden'>
            <table className='w-full'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='text-left px-6 py-3 text-gray-600'>Job Title</th>
                  <th className='text-left px-6 py-3 text-gray-600'>Location</th>
                  <th className='text-left px-6 py-3 text-gray-600'>Type</th>
                  <th className='text-left px-6 py-3 text-gray-600'>Applicants</th>
                  <th className='text-left px-6 py-3 text-gray-600'>Posted</th>
                  <th className='text-left px-6 py-3 text-gray-600'>Action</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id} className='border-t border-gray-100 hover:bg-gray-50'>
                    <td className='px-6 py-4 font-medium text-gray-800'>{job.title}</td>
                    <td className='px-6 py-4 text-gray-500'>{job.location}</td>
                    <td className='px-6 py-4 text-gray-500'>{job.jobType}</td>
                    <td className='px-6 py-4'>
                      <span className='bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium'>
                        {job.applications?.length || 0} applicants
                      </span>
                    </td>
                    <td className='px-6 py-4 text-gray-500 text-sm'>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </td>
                    <td className='px-6 py-4'>
                      <button
                        onClick={() => navigate(`/admin/applicants/${job._id}`)}
                        className='bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 text-sm'
                      >
                        View Applicants
                      </button>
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

export default RecruiterDashboard