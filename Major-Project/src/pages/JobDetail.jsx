import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'

const JobDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/v1/job/get/${id}`, {
          withCredentials: true
        })
        setJob(res.data.job)
      } catch (err) {
        console.error('Failed to fetch job:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchJob()
  }, [id])

  const handleApply = async () => {
    setApplying(true)
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/application/apply/${id}`,
        { withCredentials: true }
      )
      if (res.data.success) {
        setApplied(true)
        alert('Applied successfully!')
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to apply'
      if (msg.includes('already applied')) {
        setApplied(true)
      }
      alert(msg)
    } finally {
      setApplying(false)
    }
  }

  if (loading) return <div className='text-center mt-20 text-gray-500'>Loading...</div>
  if (!job) return <div className='text-center mt-20 text-gray-500'>Job not found</div>

  return (
    <div>
      <Navbar />
      <div className='max-w-4xl mx-auto px-4 py-10'>
        <div className='bg-white p-8 rounded-lg shadow-md border border-gray-100'>

          <div className='flex justify-between items-start'>
            <div>
              <h1 className='text-3xl font-bold text-gray-800'>{job.title}</h1>
              <p className='text-gray-500 mt-1'>
                {job.company?.name} · {job.location} · {job.jobType}
              </p>
            </div>
            <button
              onClick={handleApply}
              disabled={applying || applied}
              className='bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60'
            >
              {applied ? 'Applied' : applying ? 'Applying...' : 'Apply Now'}
            </button>
          </div>

          <div className='flex gap-3 mt-4'>
            <span className='bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm'>
              {job.salary} LPA
            </span>
            <span className='bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm'>
              {job.jobType}
            </span>
            <span className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm'>
              {job.position} Openings
            </span>
          </div>

          <hr className='my-6' />

          <div className='mb-6'>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Job Description</h2>
            <p className='text-gray-600 leading-relaxed'>{job.description}</p>
          </div>

          <div className='mb-6'>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Requirements</h2>
            <ul className='list-disc list-inside text-gray-600 space-y-1'>
              {job.requirements?.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Job Details</h2>
            <div className='grid grid-cols-2 gap-4 text-gray-600'>
              <div><span className='font-medium'>Location:</span> {job.location}</div>
              <div><span className='font-medium'>Salary:</span> ₹{job.salary} LPA</div>
              <div><span className='font-medium'>Experience:</span> {job.experienceLevel} Years</div>
              <div><span className='font-medium'>Job Type:</span> {job.jobType}</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default JobDetail