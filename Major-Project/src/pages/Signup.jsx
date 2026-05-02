// import { Link } from 'react-router-dom'
// import Navbar from '../components/shared/Navbar'

// const Signup = () => {
//   return (
//     <div>
//       <Navbar />
//       <div className='flex items-center justify-center min-h-screen bg-gray-50'>
//         <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'>
//           <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>Sign Up</h1>

//           <div className='mb-4'>
//             <label className='block text-gray-600 mb-1'>Full Name</label>
//             <input
//               type='text'
//               placeholder='Enter your full name'
//               className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
//             />
//           </div>

//           <div className='mb-4'>
//             <label className='block text-gray-600 mb-1'>Email</label>
//             <input
//               type='email'
//               placeholder='Enter your email'
//               className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
//             />
//           </div>

//           <div className='mb-4'>
//             <label className='block text-gray-600 mb-1'>Phone Number</label>
//             <input
//               type='text'
//               placeholder='Enter your phone number'
//               className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
//             />
//           </div>

//           <div className='mb-4'>
//             <label className='block text-gray-600 mb-1'>Password</label>
//             <input
//               type='password'
//               placeholder='Enter your password'
//               className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
//             />
//           </div>

//           <div className='mb-4 flex gap-4'>
//             <label className='flex items-center gap-2 cursor-pointer'>
//               <input type='radio' name='role' value='student' /> Student
//             </label>
//             <label className='flex items-center gap-2 cursor-pointer'>
//               <input type='radio' name='role' value='recruiter' /> Recruiter
//             </label>
//           </div>

//           <div className='mb-6'>
//             <label className='block text-gray-600 mb-1'>Profile Photo</label>
//             <input type='file' className='w-full border border-gray-300 px-4 py-2 rounded-lg' />
//           </div>

//           <button className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700'>
//             Sign Up
//           </button>

//           <p className='text-center text-gray-500 mt-4'>
//             Already have an account?{' '}
//             <Link to='/login' className='text-purple-600 hover:underline'>Login</Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Signup


import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUser } from '../redux/slices/authSlice'
import Navbar from '../components/shared/Navbar'

const Signup = () => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [profilePhoto, setProfilePhoto] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('fullname', fullName)
      formData.append('email', email)
      formData.append('phoneNumber', phone)
      formData.append('password', password)
      formData.append('role', role)
      if (profilePhoto) formData.append('file', profilePhoto)

      const res = await axios.post(
        'http://localhost:3000/api/v1/user/register',
        formData,
        { withCredentials: true, headers: { 'Content-Type': 'multipart/form-data' } }
      )
      if (res.data.success) {
        navigate('/login')
      }
    } catch (err) {
      console.error(err.response?.data?.message || 'Signup failed')
      alert(err.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='flex items-center justify-center min-h-screen bg-gray-50'>
        <form
          onSubmit={handleSignup}
          className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'
        >
          <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>Sign Up</h1>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Full Name</label>
            <input
              type='text'
              placeholder='Enter your full name'
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
            />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Email</label>
            <input
              type='email'
              placeholder='Enter your email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
            />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Phone Number</label>
            <input
              type='text'
              placeholder='Enter your phone number'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
            />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-600 mb-1'>Password</label>
            <input
              type='password'
              placeholder='Enter your password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
            />
          </div>

          <div className='mb-4 flex gap-4'>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input
                type='radio'
                name='role'
                value='student'
                checked={role === 'student'}
                onChange={(e) => setRole(e.target.value)}
              /> Student
            </label>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input
                type='radio'
                name='role'
                value='recruiter'
                checked={role === 'recruiter'}
                onChange={(e) => setRole(e.target.value)}
              /> Recruiter
            </label>
          </div>

          <div className='mb-6'>
            <label className='block text-gray-600 mb-1'>Profile Photo</label>
            <input
              type='file'
              accept='image/*'
              onChange={(e) => setProfilePhoto(e.target.files[0])}
              className='w-full border border-gray-300 px-4 py-2 rounded-lg'
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60'
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>

          <p className='text-center text-gray-500 mt-4'>
            Already have an account?{' '}
            <Link to='/login' className='text-purple-600 hover:underline'>Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup