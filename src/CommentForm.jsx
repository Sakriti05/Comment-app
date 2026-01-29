import {useState} from "react";

export default function CommentForm(){
     let [formData, setFormData] = useState({
        username : "",
        Remarks : "",
        rating : 5
     });

     let handleInputChange = (event) => {
        setFormData((currData) => {
            return{...currData, [event.target.name]: event.target.value};
        });
     };

     let handleSubmit = (event) => {
        console.log(formData);
        event.preventDefault();
        setFormData({
            username : "",
        Remarks : "",
        rating : 5
        })
     }

    return (
        <div>
            <h4>GIVA A COMMENT!</h4>
            <form onSubmit = {handleSubmit}>
                <label htmlFor = "username">username</label> &nbsp;
                <input type="text" placeholder="username"
                 value ={formData.username}
                 onChange = {handleInputChange}
                 id = "username"
                 name = "username"/>
                <br /><br /><br />
                 
                 <label htmlFor="remark">remarks</label> &nbsp;
                <textarea value ={formData.Remarks}
                 placeholder="remarks" 
                 onChange = {handleInputChange}
                 id ="remark"
                 name = "Remarks">Remarks</textarea>
                <br /><br /><br />
                 
                 <label htmlFor ="rating">rating</label> &nbsp;
                 <input type="number"
                  placeholder="rating" min ={1} max={5} 
                  value ={formData.rating} 
                  onChange = {handleInputChange}
                  id ="rating" 
                  name = "rating"/>
                 <br /><br /><br />
                 <button>Add comment</button>
            </form>
        </div>
    );
}