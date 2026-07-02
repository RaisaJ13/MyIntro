import React from 'react'
import { GrLinkNext } from "react-icons/gr";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 bg-purple-100 border border-purple-300 rounded-lg
                dark:bg-gray-900 dark:border-gray-700">
      <div>
        Myself Jannatur Raisa. 
        I am a student of Computer Science and Engineering at Ahsanullah University Science and Technology. 
        I have a strong passion for web development and have been actively learning and honing my skills in this field. 
        I am proficient in HTML, CSS, JavaScript, and React.js, and I enjoy creating responsive and user-friendly web applications. 
        In addition to my technical skills, I am also a quick learner and a team player, always eager to collaborate with others and contribute to the success of a project.
      </div>
      <div>
        <button onClick={() => {}} className=' cursor-pointer btn btn-primary'>
          <GrLinkNext />
      </button> 
      </div>
    </div>
  )
}
