// import { Link } from 'react-router-dom'
// import Navbar from '../components/shared/Navbar'

// const Login = () => {
//   return (
//     <div>
//       <Navbar />
//       <div className='flex items-center justify-center min-h-screen bg-gray-50'>
//         <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'>
//           <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>Login</h1>
          
//           <div className='mb-4'>
//             <label className='block text-gray-600 mb-1'>Email</label>
//             <input
//               type='email'
//               placeholder='Enter your email'
//               className='w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500'
//             />
//           </div>

//           <div className='mb-6'>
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

//           <button className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700'>
//             Login
//           </button>

//           <p className='text-center text-gray-500 mt-4'>
//             Don't have an account?{' '}
//             <Link to='/signup' className='text-purple-600 hover:underline'>Sign Up</Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUser } from '../redux/slices/authSlice'
import Navbar from '../components/shared/Navbar'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post(
        'http://localhost:3000/api/v1/user/login',
        { email, password, role },
        { withCredentials: true }
      )
      if (res.data.success) {
        dispatch(setUser(res.data.user))
        navigate('/')
      }
    } catch (err) {
      console.error(err.response?.data?.message || 'Login failed')
      alert(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='flex items-center justify-center min-h-screen bg-gray-50'>
        <form
          onSubmit={handleLogin}
          className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'
        >
          <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>Login</h1>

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

          <div className='mb-6'>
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

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60'
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p className='text-center text-gray-500 mt-4'>
            Don't have an account?{' '}
            <Link to='/signup' className='text-purple-600 hover:underline'>Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login