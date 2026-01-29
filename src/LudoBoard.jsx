import {useState} from 'react';


export default function LudoBoard() {
    const [blueMoves, setBlueMoves] = useState(0);
    const [greenMoves, setGreenMoves] = useState(0);
    const [redMoves, setRedMoves] = useState(0);
    const [yellowMoves, setYellowMoves] = useState(0);

    return (
        <div>
            <p>Game begins</p>
            <div className="board">
                <p>blue moves = {blueMoves} </p>
                <button style={{ backgroundColor: 'blue', color: 'white' }} onClick={() => setBlueMoves(blueMoves + 1)}>+1</button>

                <p>green moves = {greenMoves} </p>
                <button style={{ backgroundColor: 'green', color: 'white' }} onClick={() => setGreenMoves(greenMoves + 1)}>+1</button>

                <p>red moves = {redMoves} </p>
                <button style={{ backgroundColor: 'red', color: 'white' }} onClick={() => setRedMoves(redMoves + 1)}>+1</button>

                <p>yellow moves = {yellowMoves} </p>
                <button style={{ backgroundColor: 'yellow', color: 'white' }} onClick={() => setYellowMoves(yellowMoves + 1)}>+1</button>



            </div>
        </div>
    )
};