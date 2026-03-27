import React from 'react'

function Button({Name}) {
  return (
    <div>
      <button className="inline-flex items-center m-5 justify-center px-4 py-2 font-sans font-semibold tracking-wide text-white bg-blue-500 rounded-lg h-[40px]">
                {Name}
        </button>
    </div>
  )
}

export default Button
