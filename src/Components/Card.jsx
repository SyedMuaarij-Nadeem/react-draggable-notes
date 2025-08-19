import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { motion, scale } from "motion/react"




const Card = ({ data, reference }) => {
    return (
        <motion.div drag dragConstraints={reference} whileDrag={{ scale: 1.1 }} className='relative flex-shrink-0 bg-zinc-900/90 w-44 h-56 rounded-[35px] text-white p-5 overflow-hidden'>
            <FaRegFileAlt />
            <p className='mt-3 text-xs font-medium leading-tight'>{data.desc}</p>
            <div className='footer absolute w-full bottom-0 left-0'>
                <div className='flex justify-between items-center px-6 py-2'>
                    <h5 className='text-xs mb-1.5'>{data.size}</h5>
                    <span className='bg-zinc-600 rounded-full w-5 h-5 flex justify-center items-center mb-2'>
                        {data.close ? <IoClose size=".7em" /> : <MdOutlineFileDownload size=".9em" />}
                    </span>
                </div>
                {data.tag.isOpen &&
                    <div className={`tag flex items-center justify-center w-full pt-2 pb-3 ${data.tag.color === "blue" ? "bg-blue-500" : "bg-green-600"}`}>
                        <h5 className='text-xs'>{data.tag.title}</h5>
                    </div>
                }
            </div>


        </motion.div>
    )
}

export default Card