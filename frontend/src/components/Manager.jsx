import React, { useEffect } from 'react'
import { useRef } from 'react'
import { useState } from 'react';

import { toast, ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { v4 as uuidv4 } from 'uuid';


const Manager = () => {

    const [form, setForm] = useState({ site: '', username: '', password: '' });
    const visibilityRef = useRef(); // reference to eye icons
    const passwordRef = useRef();
    const [passwordArray, SetpasswordArray] = useState([]);

    const getPasswords = async () => {
        let r = await fetch('http://localhost:3000/');
        let passwords = await r.json();
        console.log(passwords);
        SetpasswordArray(passwords);

    }
    useEffect(() => {
        getPasswords();
    }, []);

    const showPassword = () => {
        // toggle icon
        if (visibilityRef.current.src.includes('icons/crosseye.png')) {
            visibilityRef.current.src = 'icons/eye.png';
            passwordRef.current.type = 'password';
        }
        else {
            visibilityRef.current.src = 'icons/crosseye.png';
            passwordRef.current.type = 'text'
        }
    }

    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            // If any such id exists in the db, delete it 
            await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

            SetpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })


            // Otherwise clear the form and show toast

            setForm({ site: "", username: "", password: "" });
            // console.log([...passwordArray, form]);// this is the new data after adding
            visibilityRef.current.src = 'icons/eye.png';

            toast('Password Saved!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        }
        else toast('Enter valid data !!');
    }

    const enableWriting = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        visibilityRef.current.src = 'icons/eye.png';
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text);

        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
        });

    }

    const editPassword = (id) => {
        console.log('Editing password with id', id);
        setForm({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        SetpasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const deletePassword = async (id) => {
        console.log('Deleting password with id', id);
        let c = confirm('Do you really want to delete this Password');
        if (c) {

            SetpasswordArray(passwordArray.filter(item => item.id !== id));

            await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })

            toast('Password deleted!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        }

    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />



            <div className="absolute inset-0 -z-10 h-full w-full bg-red-700 [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

            <div className="md:mycontainer p-2 md:w-3/5 mx-auto">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span></h1>
                <p className='text-green-900 text-center text-lg'>your own password manager</p>

                <div className="text-black flex flex-col items-center p-4 gap-8">
                    <input value={form.site} onChange={enableWriting} placeholder='Enter Website URL' className='rounded-xl border border-green-500 text-black px-4 py-1 w-full' type="text" name="site" id="" />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8 md:gap-4">
                        <input value={form.username} onChange={enableWriting} placeholder='Enter Username' className='rounded-xl border border-green-500 text-black w-full px-4 py-1' type="text" name='username' id='' />

                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={enableWriting} placeholder='Enter Password' className='rounded-xl border border-green-500 text-black w-full px-4 py-1' type="password" name='password' id='' />
                            <span className='absolute right-[3px] top-[10px] cursor-pointer' onClick={showPassword}><img ref={visibilityRef} width={[15]} src="icons/eye.png" alt="visibile" /></span>
                        </div>

                    </div>


                    <button onClick={savePassword} className='text-black flex justify-center items-center cursor-pointer w-fit bg-green-500 py-1 px-5 rounded-full'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save</button>
                </div>


                <div className="passwordTable">

                    <div className="font-bold"><span className='text-green-500'></span>Your Secure<span className='text-green-700'>Passes &gt;&gt;</span></div>
                    {passwordArray.length === 0 && <div>No passwords to show !!</div>}
                    {passwordArray.length !== 0 && (<table className="w-full table-fixed rounded-md overflow-hidden my-4">
                        <thead className='bg-green-800 text-white max-w-screen'>
                            <tr>
                                <th className='w-1/4 py-2'>Website</th>
                                <th className='w-1/4 py-2'>Username</th>
                                <th className='w-1/4 py-2'>Password</th>
                                <th className='w-1/5 py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>

                            {/* show all passwords */}
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='border border-white text-center'> <div className='flex justify-center items-center'> <a href={item.site} target='_blank' className='w-[65%] overflow-hidden'>{item.site}</a><lord-icon className='cursor-pointer' onClick={() => copyText(item.site)} src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ width: '20px', height: '20px' }}></lord-icon></div></td>
                                    <td className='border border-white text-center'> <div className='flex justify-center items-center'> <span className='overflow-hidden w-[65%]'>{item.username}</span><lord-icon className='cursor-pointer' onClick={() => copyText(item.username)} src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ width: '20px', height: '20px' }}></lord-icon></div></td>
                                    <td className='border border-white text-center'><div className='flex justify-center items-center'> <span className='overflow-hidden w-[65%]'>{"*".repeat(item.password.length)}</span><lord-icon className='cursor-pointer' onClick={() => copyText(item.password)} src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ width: '20px', height: '20px' }}></lord-icon></div></td>
                                    <td className='border border-white text-center'><div className='flex justify-center items-center'><span><lord-icon onClick={() => editPassword(item.id)} className='cursor-pointer mx-1' src="https://cdn.lordicon.com/ntjwyxgv.json" trigger="hover" style={{ width: "20px", height: "20px" }}></lord-icon></span><span><lord-icon onClick={() => deletePassword(item.id)} className='cursor-pointer mx-1' src="https://cdn.lordicon.com/xyfswyxf.json" trigger="hover" style={{ width: "20px", height: "20px" }}></lord-icon></span> </div></td>
                                </tr>
                            })}

                        </tbody>
                    </table>)}
                </div>
            </div>
        </>
    )
}

export default Manager

