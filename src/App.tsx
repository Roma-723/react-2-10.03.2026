import React, { useState } from 'react'
import { useTodo } from './store/todo'
import { useFormik } from 'formik'
import Switch from '@mui/material/Switch';

const App = () => {
  const label = { inputProps: { 'aria-label': 'Switch demo' } };
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)
  const { data, deleteUser, addUser, checkUser, editUser } = useTodo()
  const [idx, setIdx] = useState(null)
  const { handleSubmit, values, handleChange, resetForm, setFieldValue } = useFormik({
    initialValues: {
      name: "",
      age: 0
    },

    onSubmit: (values) => {
      if (idx) {
        editUser({ id: idx, ...values, status: false })
      }
      else {
        addUser({
          id: Date.now(),
          name: values.name,
          age: Number(values.age),
          status: false
        })
      }
      resetForm()
    }
  })
  const handleEdit = (e) => {
    setIdx(e.id)
    setFieldValue("name", e.name)
    setFieldValue("age", e.age)

  }
  function modalInfo(e) {
    setUser(e)
    setOpen(true)
  }
  return (
    <div className='bg-gray-100 min-h-screen'>
      <div className="flex justify-center pt-10">
        <div className="bg-white shadow-lg rounded-xl p-6 flex gap-4 items-center">
          <form onSubmit={handleSubmit}>
            <input
              value={values.name}
              name="name"
              type="text"
              onChange={handleChange}
              placeholder="name"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />

            <input
              value={values.age}
              name="age"
              type="number"
              onChange={handleChange}
              placeholder="age"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
            <button
              type='submit'
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition">
              Save
            </button>
          </form>
        </div>
      </div>

      <div className='flex items-center justify-center mt-10'>
        <table className='w-[80%] bg-white shadow-lg rounded-xl overflow-hidden'>
          <thead className='bg-gray-800 text-white'>
            <tr>
              <th className='p-4 text-xl'>Id</th>
              <th className='p-4 text-xl'>FullName</th>
              <th className='p-4 text-xl'>Age</th>
              <th className='p-4 text-xl'>Status</th>
              <th className='p-4 text-xl'>Actions</th>
            </tr>
          </thead>

          <tbody className='text-center'>
            {data.map((e) => (
              <tr key={e.id} className='border-b hover:bg-gray-100 transition'>
                <td className='p-3'>{e.id}</td>
                <td className='p-3 text-lg font-semibold'>{e.name}</td>
                <td className='p-3'>{e.age}</td>

                <td className='p-3'>
                  <span className={`px-3 py-1 rounded-full text-white text-sm ${e.status ? "bg-green-500" : "bg-red-500"}`}>
                    {e.status ? "active" : "inactive"}
                  </span>
                </td>

                <td className='p-3'>
                  <div className='flex justify-center gap-3'>
                    <button
                      onClick={() => deleteUser(e.id)}
                      className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition'>
                      Delete
                    </button>

                    <button onClick={() => handleEdit(e)} className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition'>
                      Edit
                    </button>

                    <button onClick={() => modalInfo(e)} className='bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg transition'>
                      Info
                    </button>
                    <Switch checked={e.status} onChange={() => checkUser(e.id)} {...label} defaultChecked />
                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-[300px]">

            <h2 className="text-xl font-bold mb-4">User Info</h2>

            <p><b>ID:</b> {user.id}</p>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Age:</b> {user.age}</p>
            <p><b>Status:</b> {user.status ? "active" : "inactive"}</p>

            <button
              onClick={() => setOpen(false)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default App