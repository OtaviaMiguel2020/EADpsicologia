import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function page() {
  return (
    <>
    <nav className='max-w-6xl mx-auto p-4 mt-5 bg-blue-200 shadow-md rounded-full'>
      <div className='flex justify-between items-center '>
        <div className="">
          <h1>logo</h1>
        </div>
        <div className="">
          <ul>
            <li>Home</li>
          </ul>
        </div>
        <div className="">
          <Button>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </nav>
    </>
  )
}
