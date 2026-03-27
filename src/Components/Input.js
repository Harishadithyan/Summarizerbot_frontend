import React from 'react'

function Input({Name,placeholder}) {
  return (
    <div className=''>
      <input
        type="text"
        name={Name}
        placeholder={placeholder}
        className="w-[300px] border border-slate-200 rounded-lg py-3 px-5 outline-none  bg-transparent"
      />
    </div>
  )
}

export default Input
