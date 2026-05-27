:root {
    font-family: "Helvetica Neue", Arial, sans-serif;
    color: #3d2817;
    background: #fef8f3;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    background: #fef8f3;
}

.page-shell {
    max-width: 600px;
    margin: 0 auto;
    padding: 40px 20px;
}

header {
    text-align: center;
    margin-bottom: 40px;
}

header h1 {
    margin: 0 0 10px;
    font-size: 2.5rem;
    color: #c97c4c;
}

header p {
    margin: 0;
    color: #9a7563;
    font-size: 1.1rem;
}

main {
    background: #fffbf7;
    border-radius: 24px;
    padding: 40px 28px;
    box-shadow: 0 20px 40px rgba(61, 40, 23, 0.08);
    border: 1px solid rgba(201, 124, 76, 0.12);
}

.game-status {
    text-align: center;
    margin-bottom: 32px;
}

#status {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 600;
    color: #3d2817;
}

.game-board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 28px;
}

.cell {
    width: 100%;
    aspect-ratio: 1;
    border: 2px solid #e8d5c4;
    border-radius: 16px;
    background: #fef3eb;
    font-size: 2.5rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    color: #c97c4c;
}

.cell:hover {
    background: #f9e5d3;
    border-color: #c97c4c;
}

.cell:disabled {
    cursor: not-allowed;
}

.reset-button {
    width: 100%;
    padding: 14px 24px;
    border: none;
    border-radius: 14px;
    background: #c97c4c;
    color: #fffbf7;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: opacity 0.2s;
}

.reset-button:hover {
    opacity: 0.95;
}

@media (max-width: 480px) {
    .page-shell {
        padding: 20px 16px;
    }

    main {
        padding: 24px 20px;
    }

    header h1 {
        font-size: 2rem;
    }

    .cell {
        font-size: 2rem;
    }
}