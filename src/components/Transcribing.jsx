import React from 'react'

export default function Transcribing({ downloading }) {

  return (
    <div className='flex items-center flex-col justify-center gap-10 md:gap-14 pb-24 flex-1'>
        <div className="flex flex-col gap-2 sm:gap-4 text-center">
            <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl'>Transcribing</h1>
            <p>{!downloading ? 'warming up cylinders' : 'core cylinders engaged'}</p>
        </div> 
        <div className='flex flex-col gap-2 max-w-[500px] mx-auto w-full'>
            {[1,2,3].map(val => {
                return <div key={val} className={`rounded-full h-2 bg-slate-400 loading ` + `loading${val}`}></div>
            })}
        </div>
    </div>
  )
}
