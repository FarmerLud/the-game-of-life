let play = false
const n = 10

// obtener todos los elementos con la clase cell
const tds = document.querySelectorAll('.cell')

// recorrer todos los tds
for (const td of tds) {
    // a cada td le definimos el evento click
    td.onclick = () => {
        const isActive = td.className.includes('active-cell')
        td.className = isActive ? 'cell' : 'cell active-cell'
    }
}

// evento del botón
const playButton = document.querySelector('.play-button')
playButton.onclick = () => {
    play = !play
    playButton.innerText = play ? 'Pause' : 'Play'
}

// intervalo de tiempo
setInterval(() => {
    if (!play) return

    // Averiguar si va vivir o morir
    const aliveStatus = [] // [true,true,false,...,true]
    let index = 1
    for (const td of tds) {
        const isActive = td.className.includes('active-cell')
        const row = Math.ceil(index / n)
        let col = index % n
        col = !col ? n : col

        // vecinos
        const vcs = [
            { row: row - 1, col: col - 1 },
            { row: row - 1, col: col },
            { row: row - 1, col: col + 1 },
            { row: row, col: col - 1 },
            { row: row, col: col + 1 },
            { row: row + 1, col: col - 1 },
            { row: row + 1, col: col },
            { row: row + 1, col: col + 1 },
        ]

        // vecinos que sí existen
        const vcsExists = vcs.filter(
            ({ row, col }) => row >= 1 && row <= 10 && col >= 1 && col <= 10,
        )

        // indices de los vecinos existentes
        const vcsIndexes = vcsExists.map(({ row, col }) => (row - 1) * n + col)

        // los tds de los vecinos existentes
        const vcsTds = vcsIndexes.map((index) => tds[index - 1])

        // cantidad de vecinos activos
        const nVcsActives = vcsTds.filter((td) =>
            td.className.includes('active-cell'),
        ).length

        // saber si se mantiene vivo
        const isAlive = isActive
            ? nVcsActives === 2 || nVcsActives === 3
            : nVcsActives === 3

        // guardar el estado para actualizarlo a futuro
        aliveStatus.push(isAlive)

        index++
    }

    // actualizar los estados
    tds.forEach((td, index) => {
        const isAlive = aliveStatus[index]
        td.className = isAlive ? 'cell active-cell' : 'cell'
    })
}, 250)
