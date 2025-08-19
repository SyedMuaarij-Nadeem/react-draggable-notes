import React, { useRef } from 'react'
import Card from './Card'

const Foreground = () => {

    const ref = useRef(null);

    const data = [
        {
            desc: "This is Card #1. Its color is green and has a Download button.",
            size: ".5mb",
            close: false,
            tag: {
                isOpen: true,
                title: "Download Now",
                color: "green"
            },
        },

        {
            desc: "This is Card #1. Its color is green and has a Download button.",
            size: ".5mb",
            close: true,
            tag: {
                isOpen: true,
                title: "Upload",
                color: "blue"
            },
        },

        {
            desc: "This is Card #1. Its color is green and has a Download button.",
            size: ".5mb",
            close: true,
            tag: {
                isOpen: false,
                title: "Download Now",
                color: "blue"
            },
        },
    ]

    return (
        <div ref={ref} className='fixed z-[3] top-0 left-0 w-full h-full flex flex-wrap gap-3.5 p-4'>
            {data.map((item, index) => (
                <Card data={item} reference={ref} />
            ))}
        </div>
    )
}

export default Foreground