import React from 'react'
import { GrLinkNext } from "react-icons/gr";
import AUST from '../assets/imgs/AUST.jpg'
import mubc from '../assets/imgs/mubc.jpg'
import bnmpc from '../assets/imgs/bnmpc.jpeg'

export default function Education() {
  return (
    <div>
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 bg-purple-100 border border-purple-300 rounded-lg
                dark:bg-gray-900 dark:border-gray-700">
        <div >
            My school was Monipur High School and College. 
            I have completed my SSC in 2019. 
            <div onClick={() => window.open()} className="cursor-pointer">
              <GrLinkNext />
            </div>
            <img src={mubc} alt="MUBC" className='w-20 h-20 rounded-full' />
        </div>
      </div>
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 bg-purple-100 border border-purple-300 rounded-lg
                dark:bg-gray-900 dark:border-gray-700">
        <div>     
            And My College was Birshreshtha Noor Mohammad Public College. 
            I have completed my HSC in 2021.
            <div onClick={() => window.open()} className="cursor-pointer">
              <GrLinkNext />
            </div>
            <img src= {bnmpc} alt="BNMPC" className='w-20 h-20 rounded-full' />
        </div>
      </div>
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 bg-purple-100 border border-purple-300 rounded-lg
              dark:bg-gray-900 dark:border-gray-700">
        <div>
         I Studing in AUST(Ahsanullah University of Science and Technology) in CSE department.
            <div onClick={() => window.open()} className="cursor-pointer x-2">
              <GrLinkNext />
            </div>
            <img src={AUST} alt="AUST" className='w-20 h-20 rounded-full' />
        </div>
      </div>
    </div>
  )
}
