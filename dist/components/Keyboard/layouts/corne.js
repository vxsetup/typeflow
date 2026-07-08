export const corneLayout = {
    id: 'corne',
    name: 'Corne (CRKBD)',
    type: 'split',
    leftHalf: [
        [
            { key: 'q', label: 'Q', row: 0, col: 0 },
            { key: 'w', label: 'W', row: 0, col: 1 },
            { key: 'e', label: 'E', row: 0, col: 2 },
            { key: 'r', label: 'R', row: 0, col: 3 },
            { key: 't', label: 'T', row: 0, col: 4 },
        ],
        [
            { key: 'a', label: 'A', row: 1, col: 0 },
            { key: 's', label: 'S', row: 1, col: 1 },
            { key: 'd', label: 'D', row: 1, col: 2 },
            { key: 'f', label: 'F', row: 1, col: 3 },
            { key: 'g', label: 'G', row: 1, col: 4 },
        ],
        [
            { key: 'z', label: 'Z', row: 2, col: 0 },
            { key: 'x', label: 'X', row: 2, col: 1 },
            { key: 'c', label: 'C', row: 2, col: 2 },
            { key: 'v', label: 'V', row: 2, col: 3 },
            { key: 'b', label: 'B', row: 2, col: 4 },
        ]
    ],
    rightHalf: [
        [
            { key: 'y', label: 'Y', row: 0, col: 0 },
            { key: 'u', label: 'U', row: 0, col: 1 },
            { key: 'i', label: 'I', row: 0, col: 2 },
            { key: 'o', label: 'O', row: 0, col: 3 },
            { key: 'p', label: 'P', row: 0, col: 4 },
        ],
        [
            { key: 'h', label: 'H', row: 1, col: 0 },
            { key: 'j', label: 'J', row: 1, col: 1 },
            { key: 'k', label: 'K', row: 1, col: 2 },
            { key: 'l', label: 'L', row: 1, col: 3 },
            { key: ';', label: ';', row: 1, col: 4 },
        ],
        [
            { key: 'n', label: 'N', row: 2, col: 0 },
            { key: 'm', label: 'M', row: 2, col: 1 },
            { key: ',', label: ',', row: 2, col: 2 },
            { key: '.', label: '.', row: 2, col: 3 },
            { key: '/', label: '/', row: 2, col: 4 },
        ]
    ],
    thumbClusterLeft: [
        { key: 'lower', label: 'LWR', row: 3, col: 0, isThumb: true },
        { key: ' ', label: 'SPC', row: 3, col: 1, isThumb: true },
        { key: 'shift', label: 'SFT', row: 3, col: 2, isThumb: true },
    ],
    thumbClusterRight: [
        { key: 'enter', label: 'ENT', row: 3, col: 0, isThumb: true },
        { key: ' ', label: 'SPC', row: 3, col: 1, isThumb: true },
        { key: 'raise', label: 'RSE', row: 3, col: 2, isThumb: true },
    ]
};
