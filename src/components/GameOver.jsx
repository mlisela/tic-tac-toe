export default function GameOver({ winner, onReset }) {
    return (
        <>
            <div id="game-over">
                <h2>GAME OVER</h2>
                {winner && <p>{`Player ${winner} won`}</p>}
                {!winner && <p>It's a draw!</p>}
                <button id="play-again-button" onClick={onReset}>
                    Play Again
                </button>
            </div>
        </>
    );
}