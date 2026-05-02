import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'
import { useSearchParams } from 'react-router-dom'

const PostJob = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [requirements, setRequirements] = useState('')
  const [salary, setSalary] = useState('')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('Full Time')
  const [position, setPosition] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [companyId, setCompanyId] = useState(searchParams.get('companyId') || '')

  const handlePostJob = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post(
        'http://localhost:3000/api/v1/job/post',
        { title, description, requirements, salary, location, jobType, position, experienceLevel, companyId },
        { withCredentials: true }
      )
      if (res.data.success) {
        alert('Job posted successfully!')
        navigate('/jobs')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='max-w-3xl mx-auto px-4 py-10'>
        <form onSubmit={handlePostJob} className='bg-white p-8 rounded-lg shadow-md border border-gray-100'>
          <h1 className='text-2xl font-bold text-gray-800 mb-6'>Post a New Job</h1>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Job Title</label>
            <input type='text' placeholder='e.g. Frontend Developer' value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Description</label>
            <textarea rows='4' placeholder='Job description...' value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Requirements <span className='text-gray-400 text-sm'>(comma separated)</span></label>
            <textarea rows='3' placeholder='e.g. React, Node.js, 2 years experience' value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
          </div>

          <div className='grid grid-cols-2 gap-4 mb-4'>
            <div>
              <label className='block text-gray-600 mb-1'>Salary (LPA)</label>
              <input type='text' placeholder='e.g. 12' value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
            </div>
            <div>
              <label className='block text-gray-600 mb-1'>Location</label>
              <input type='text' placeholder='e.g. Bangalore' value={location}
                onChange={(e) => setLocation(e.target.value)}
                className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4 mb-4'>
            <div>
              <label className='block text-gray-600 mb-1'>Job Type</label>
              <select value={jobType} onChange={(e) => setJobType(e.target.value)}
                className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'>
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Internship</option>
              </select>
            </div>
            <div>
              <label className='block text-gray-600 mb-1'>Number of Openings</label>
              <input type='number' placeholder='e.g. 5' value={position}
                onChange={(e) => setPosition(e.target.value)}
                className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
            </div>
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Experience Level (Years)</label>
            <input type='number' placeholder='e.g. 2' value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
          </div>

          <div className='mb-6'>
            <label className='block text-gray-600 mb-1'>Company ID</label>
            <input type='text' placeholder='Paste your company ID' value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500' />
            <p className='text-xs text-gray-400 mt-1'>You need to create a company first to get a Company ID</p>
          </div>

          <button type='submit' disabled={loading}
            className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60'>
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default PostJob