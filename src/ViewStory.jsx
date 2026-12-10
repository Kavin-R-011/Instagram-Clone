import React, { useState , useEffect } from 'react'
import { useParams ,Link ,useNavigate} from 'react-router-dom' 

function ViewStory() {

    const {id} = useParams();

    const [story ,setStory] = useState(null);

    const navigate = useNavigate()

    useEffect(()=>{
        fetch(`http://localhost:3000/stories/${id}`)
        .then((data => data.json()))
        .then(data => setStory(data))
        .catch(err => console.log(err))
    },[id]);

    if(id<=0 || id>3){
      navigate("/");
    }

  return (
    <div>
      {story ? <div   className="d-flex justify-content-center align-items-center">
            <Link to={`http://localhost:5173/story/${Number(id)-1}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
            <img style={{width:"25%" , height:"100%"}} src={story.image} alt="story" classNameName="vh-100" />
            <Link to={`http://localhost:5173/story/${Number(id)+1}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
        </div> : 
        <div>Loading</div>}
    </div>
  );
}

export default ViewStory