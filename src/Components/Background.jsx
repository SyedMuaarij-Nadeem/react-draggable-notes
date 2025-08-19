import React from 'react'

const Background = () => {
    return (
        <div className='fixed w-full h-screen z-[2]'>
            <div className='absolute top-[5%] w-full flex justify-center text-xl text-zinc-500 font-medium'>Documents</div>
            <h1 className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10vw] text-zinc-900 text-center leading-none tracking-tighter font-semibold'>Docs.</h1>

        </div>
    )
}

export default Background