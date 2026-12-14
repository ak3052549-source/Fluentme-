// What each unit carries besides its word lessons, in the order a learner
// meets it: the unit's grammar points, then its dialogue, then its listening
// questions, then the unit exam. The dialogue ids are the ones the mapping
// settled on; a unit with no dialogue would simply show no conversation step.
export const UNIT_DIALOGUE: Record<string, string> = {
    U1: 'D1',
    U2: 'D31',
    U3: 'D20',
    U4: 'D14',
    U5: 'D36',
    U6: 'D3',
    U7: 'D5',
    U8: 'D12',
    U9: 'D44',
    A2U1: 'D45',
    A2U2: 'D48',
    A2U3: 'D51',
    A2U4: 'D54',
    A2U5: 'D57',
    A2U6: 'D60',
    A2U7: 'D63',
    A2U8: 'D66',
    B1U1: 'D69',
    B1U2: 'D72',
    B1U3: 'D75',
    B1U4: 'D78',
    B1U5: 'D81',
    B1U6: 'D84',
    B1U7: 'D87',
    B1U8: 'D90',
    B1U9: 'D93',
};

// A unit can carry more than one listening text. The order is the order the
// learner hears them, and the unit's conversation step is done when all of them
// are answered.
export const UNIT_TEXTS: Record<string, string[]> = {
    A2U1: ['D45', 'D46', 'D47'],
    A2U2: ['D48', 'D49', 'D50'],
    A2U3: ['D51', 'D52', 'D53'],
    A2U4: ['D54', 'D55', 'D56'],
    A2U5: ['D57', 'D58', 'D59'],
    A2U6: ['D60', 'D61', 'D62'],
    A2U7: ['D63', 'D64', 'D65'],
    A2U8: ['D66', 'D67', 'D68'],
    B1U1: ['D69', 'D70', 'D71'],
    B1U2: ['D72', 'D73', 'D74'],
    B1U3: ['D75', 'D76', 'D77'],
    B1U4: ['D78', 'D79', 'D80'],
    B1U5: ['D81', 'D82', 'D83'],
    B1U6: ['D84', 'D85', 'D86'],
    B1U7: ['D87', 'D88', 'D89'],
    B1U8: ['D90', 'D91', 'D92'],
    B1U9: ['D93', 'D94', 'D95'],
};
