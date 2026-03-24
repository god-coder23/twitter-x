import React from 'react'
import { ArrowLeft, BadgeCheck, Balloon, Briefcase, CalendarDays, Link, MapPin, Search, X } from 'lucide-react';
const MiddleContent = () => {
  return (
    <div className='w-[45%] border-r-2 border-white/20'>
        <div className='flex flex-row justify-between'>
            <div className='flex flex-row gap-3'>
                <div className='p-5 '>
                    <ArrowLeft color='white' size={20} />
                </div>
                <div>
                    <h1 className='text-white text-2xl font-bold mt-2'>Yatnesh Agarwal🇮🇳</h1>
                    <h3 className='text-gray-500 text-sm'>186 posts</h3>
                </div>
            </div>
            <div>
                <Search color='white' size={20} className='mr-10 mt-6' />
            </div>
        </div>
        <div className='h-50 w-full bg-yellow-300'></div>
        <div className='flex justify-between'>
            <img div className='h-40 w-40 rounded-full bg-gray-400 -mt-20 ml-7' src="https://pbs.twimg.com/profile_images/2013925021761282048/39xTurVi_400x400.jpg" alt="" />
            <div className='border border-white/40 w-30 h-10 rounded-3xl flex justify-center items-center mt-5 -mr-80'>
                <button className='text-white text-lg font-bold'>Edit Profile</button>
            </div>
        <div>
        </div>
        </div>
        <div>
            <h1 className='text-white ml-6 text-2xl font-bold'>Yatnesh Agarwal</h1>
            <h3 className='text-gray-400 text-md ml-6'>@YatneshA58309</h3>
            <h3 className='text-white text-lg ml-6 font-light'>Front-End Developer | React Tailwind CSS JavaScript | Newton School of Technology</h3>
        </div>
        <div className='flex flex-row'>
            <div className='flex flex-row gap-2'>
                <div className='ml-6 mt-1'>
                    <Briefcase color='gray' size={22} />
                </div>
                <h2 className='text-gray-500 mt-1'>Content Creator</h2>
                <div className='ml-6 mt-1'>
                    <MapPin color='gray' size={22} />
                </div>
                <h2 className='text-gray-500 mt-1'>India</h2>
                </div>
                <div className='flex flex-row gap-2'>
                <div className='ml-6 mt-1'>
                    <Link color='gray' size={22} />
                </div>
                <h2 className='text-blue-500 mt-1'>linkedin.com/in/yatnesh-aga…</h2>
            </div>
        </div>
        <div className='flex flex-row'>
            <div className='flex flex-row gap-2'>
            <div className='ml-6 mt-1'>
                <Balloon color='gray' size={22} />
            </div>
            <h2 className='text-gray-500 mt-1'>Born November 23, 2006</h2>
        </div>
        <div className='flex flex-row gap-2'>
            <div className='ml-6 mt-1'>
                <CalendarDays color='gray' size={22} />
            </div>
            <h2 className='text-gray-500 mt-1'>Joined September 2024</h2>
        </div>
        </div>
        <div className='flex flex-row gap-3 ml-6 mt-3'>
            <div className=' flex flex-row gap-2'>
            <h1 className='text-white font-bold'>13</h1>
            <p className='text-gray-500'>Following</p>
        </div>
        <div className='flex flex-row gap-2'>
            <h1 className='text-white font-bold'>16</h1>
            <p className='text-gray-500'>Followers</p>
        </div>
        </div>
        <div className='h-[23%] w-[95%] bg-green-900 ml-4 mt-5 rounded-3xl'>
            <div className='flex flex-col gap-0'>
                <div className='flex flex-row justify-between'>
                    <div className='m-6 flex flex-row '>
                        <h1 className='text-white text-2xl font-bold pt-3'>You aren't verified yet</h1>
                        <BadgeCheck color='white' className='mt-3 ml-1' size={30} />
                    </div>
                    <div className='mt-8 mr-4'>
                        <X color='white' size={20} />
                    </div>
                </div>
                <p className='text-md ml-6 -mt-6 text-gray-300'>Get verified for boosted replies, analytics, ad-free browsing, and more. Upgrade your profile now.</p>
            </div>
            <div className='w-30 h-10 ml-5 mt-6 bg-white flex justify-center items-center rounded-3xl'>
                <button className='font-bold'>Get Verified</button>
            </div>
        </div>
    </div>
  )
}

export default MiddleContent
