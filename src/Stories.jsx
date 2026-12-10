import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Stories() {


  const [Stories,setStories] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:3000/stories')
    .then( data => data.json())
    .then(data=> setStories(data))
    .catch(err => console.log(err))  
  },[])

  const navigate = useNavigate();

  return (
    <div className="story d-flex">
      {Stories.length>0 ? (
        Stories.map((story)=>(
          <div key={story.id}  className = "mx-1" onClick={()=>{navigate(`/story/${story.id}`)}}>
            <div className="gradient-border">
                <img src={story.profilePic} alt="dp" className="story-dp rounded-circle" />
            </div>
            <p className = "text-truncate" style={{width:"50px"}} >{story.username}</p>
          </div>
        ))
      ):(
        <p>Loading</p>
      )}
    </div>
  )
}

export default Stories