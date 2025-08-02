import React from "react";
import './pagination.css';


export default function Pagination({currentPage, setCurrentPage, totalPages}){

    let handleNext=()=> {
        if(currentPage < totalPages){
            setCurrentPage((prev) => prev+1);
        }
    }

    let handlePrev=()=> {
        if(currentPage > 1){
            setCurrentPage((prev) => prev-1);
        }
    }



    return(
        <div className="paginationContainer" >
            <div className="pageBtn">
                <button onClick={handlePrev}>Prev</button>
                <span>{currentPage} / {totalPages}</span>
                <button onClick={handleNext}>Next</button>
            </div>
        </div>
    )
}