import React from "react";
class Movie2 extends React.Component{
    movie_Name = "Durandhar";
    actor = "Ranveer";
    movie_Img ='https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQZQUEW3O10X-3WHQzy3NmIzU_5g1QC0XIcOI7oVkD4GgDmKTcuJ8vkBOcOEU2mxfkkw1p9Oksz1og2D3-0LX6afxWYoY3LqjzWOAAGgxe7s1gpBTeuRiqHVbdmA0dEs7q9bk20S_P9MnQ_P3xEMhzoa45sI.jpg?r=944'

    render() {
        return (
            <div>
                <h4>Movie Name:{this.movie_Name}</h4>
                <h2>Actor Name:{this.actor}</h2>
                <img src={this.movie_Img}/>
            </div>
        );
    }
}
export default Movie2;