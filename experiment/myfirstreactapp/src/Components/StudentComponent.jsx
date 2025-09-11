import React from "react";

function StudentComponent({name, number}){
    return(
        <>
        <div>
            Student Name = {name}
            Student Number = {number}
        </div>
        </>
    )
}

export default StudentComponent