import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/shared/Navbar'

const RegisterCompany = () => {
  const [companyName, setCompanyName] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post(
        'http://localhost:3000/api/v1/company/register',
        { companyName },
        { withCredentials: true }
      )
      if (res.data.success) {
        const companyId = res.data.company._id
        alert(`Company created! ID: ${companyId}`)
        navigate(`/admin/postjob?companyId=${companyId}`)
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to register company')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='max-w-xl mx-auto px-4 py-10'>
        <form onSubmit={handleSubmit} className='bg-white p-8 rounded-lg shadow-md border border-gray-100'>
          <h1 className='text-2xl font-bold text-gray-800 mb-2'>Register Your Company</h1>
          <p className='text-gray-500 mb-6'>Create a company before posting jobs.</p>

          <div className='mb-6'>
            <label className='block text-gray-600 mb-1'>Company Name</label>
            <input
              type='text'
              placeholder='e.g. Google, Zomato'
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60'
          >
            {loading ? 'Registering...' : 'Register Company'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default RegisterCompany