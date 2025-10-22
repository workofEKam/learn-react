import React, { useState } from 'react'

function Form() {
    const [Name, setName] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <form  onSubmit={function Print(e) {
        e.preventDefault();
        console.log("this form was submitted by "+ Name);
        setName("")
        
      }}      className="bg-gray-800 p-8 rounded-xl w-full max-w-md space-y-5">
        <h2 className="text-3xl font-semibold text-white text-center">Contact Us</h2>

        <div>
          <label className="block text-sm font-medium text-white">First Name</label>
          <input
            type="text"
            name="first-name"
            className="mt-2 w-full rounded-md bg-white/10 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="John"
            value={Name}
            onChange={function(e) {
                setName(e.target.value);
                
            }}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-indigo-500 py-2 text-white font-semibold hover:bg-indigo-400 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Form