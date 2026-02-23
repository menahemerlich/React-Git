import React, { useEffect, useState } from 'react'
import { creatBoard } from '../utils/creatBoard'

function GridLayout() {
    const [board, setBoard] = useState([])
    const [rand, setRandomIndex] = useState(0)
    const [count, setCount] = useState(0)
    const [feedback, setFidbek] = useState("")
    const rows = 10
    const cols = 10
    useEffect(() => {
        const rand = Math.floor(Math.random() * (rows * cols));
        setRandomIndex(rand);
        setBoard(creatBoard(rows, cols, rand))
        console.log(board);
    }, [])

    function checkBox(e) {
        if (feedback === "find the Secret Color! ") {
            return;
        }
        setCount(count + 1)
        if (e.target.className === "selected") {
            e.target.className = "activ"
            setFidbek("find the Secret Color! ")
        } else {
            e.target.className = "wrong"
        }
    }
    return (
        <>
        <h1>Welcome to the Game!!</h1>
            {feedback && (<div className='feedback'><h1>{feedback} </h1> <div className='activ'></div></div>)}
            <div className='grid'>
                {board.map((item, index) => {
                    return (
                        <div key={index} className={item.className} onClick={(e) => checkBox(e)}></div>
                    )
                })}
            </div>
            <h1>Clicks Counter: {count}</h1>
        </>
    )
}

export default GridLayout



