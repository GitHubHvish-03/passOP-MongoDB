import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-900 text-white'>
            <div className="flex justify-around items-center px-4 py-5 h-14 mycontainer">

                <div className="logo font-bold">
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                <ul>
                    <li className='flex gap-1 items-center bg-green-600 text-black px-3 py-1 rounded-full outline-white outline-1 cursor-pointer'>
                        <a href='github.com'><img width={30} src="icons/github.png" alt="" /></a><span>Github</span>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
