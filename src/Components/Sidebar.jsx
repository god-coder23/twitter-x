import React from 'react'
import { BellDot, Bookmark, CircleEllipsis, Ellipsis, House, LoaderPinwheel, Mail, Rocket, Search, UserRoundPen, UserRoundPlus } from 'lucide-react';
const Sidebar = () => {
  return (
    <div className='px-10 border-r-2 border-white/20'>
        <h1 className='text-white text-4xl px-10 py-3 '>X</h1>
        <div className='flex flex-col gap-6'>
            <div className='flex flex-row gap-3 ml-10'>
                <House color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Home</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <Search color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Explore</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <BellDot color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Notifications</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <UserRoundPlus color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Follow</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <Mail color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Chat</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <LoaderPinwheel color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Grok</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <Bookmark color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Bookmarks</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <Rocket color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Creator Studio</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <h1 className='text-white text-2xl mr-3'>X</h1>
                <h1 className='text-white text-2xl font-extralight ml-4 '>Premium</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <UserRoundPen color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-bold ml-4 '>Profile</h1>
            </div>
            <div className='flex flex-row gap-3 ml-10'>
                <CircleEllipsis color='white' size={25} className='mt-1'/>
                <h1 className='text-white text-2xl font-extralight ml-4 '>More</h1>
            </div>
            <div className='bg-white w-[250px] h-13 rounded-3xl flex justify-center items-center ml-7'>
                <button className='text-black text-xl font-semibold outline-none'>Post</button>
            </div>
            <div className='flex flex-row gap-3 mt-6 hover:bg-white/10 justify-center items-center w-70 h-15 rounded-4xl'>
                <img className='bg-gray-400 w-10 h-10 rounded-full' src="https://pbs.twimg.com/profile_images/2013925021761282048/39xTurVi_400x400.jpg" alt="" />
                <div className='-mt-1'>
                    <h1 className='text-white text-lg font-bold'>Yatnesh Agarwal</h1>
                    <h3 className='text-gray-400 text-sm'>@YatneshA58309</h3>
                </div>
                <div>
                    <Ellipsis color='white' size={25} className='mt-1'/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Sidebar
