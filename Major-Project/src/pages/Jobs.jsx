import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'

const Jobs = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const keyword = params.get('keyword') || ''

    const fetchJobs = async () => {
      setLoading(true)
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/job/get?keyword=${keyword}`,
          { withCredentials: true }
        )
        if (res.data.success) setJobs(res.data.jobs)
      } catch (err) {
        console.error('Failed to fetch jobs:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [location.search])

  if (loading) return <div className='text-center mt-20 text-gray-500'>Loading jobs...</div>

  return (
    <div>
      <Navbar />
      <div className='max-w-7xl mx-auto px-4 py-10'>
        <h1 className='text-3xl font-bold text-gray-800 mb-6'>Browse Jobs</h1>
        {jobs.length === 0 ? (
          <p className='text-gray-500'>No jobs found.</p>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {jobs.map((job) => (
              <div key={job._id} className='bg-white p-6 rounded-lg shadow-md border border-gray-100'>
                <h2 className='text-xl font-bold text-gray-800'>{job.title}</h2>
                <p className='text-gray-500 mt-1'>{job.company?.name} · {job.location}</p>
                <p className='text-gray-500 mt-1'>{job.salary} LPA · {job.jobType}</p>
                <button
                  onClick={() => navigate(`/jobs/${job._id}`)}
                  className='mt-4 bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700'
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Jobs