// Whether a level is behind the learner - one rule, one home, no imports.
//
// The fact used to be stored: examPassLevels wrote levels[lv].passed only when the level's units
// were finished, and a paper passed before them was held in levels[lv].paper and "promoted" by a
// second write the moment the last unit closed. Two paths close a unit - the unit exam's scoring
// and the carry that repairs units closed under the old rule - and the first version of that
// promotion ran on only one of them. That is how one fact comes to have two answers.
//
// The rule takes the three things the record can say, not two:
//
//   storedPassed  levels[lv].passed. Written by the old rule only when the level's units were
//                 finished, and by placement. It is taken as it stands: a record written under a
//                 rule that required the units is evidence that the units were there, and asking
//                 again would re-open a paper a learner has already passed - which the gate found
//                 on 1 January in the C2 seed, where the stored pass and the finished map disagree
//                 because the seed writes the first and not the second.
//   heldPaper     levels[lv].paper.passed. A paper passed before its units were done. This is the
//                 case the derivation exists for: it opens the level the moment the last unit
//                 closes, with no write to forget.
//   unitsFinished every unit of the level is finished now.
//
// A failed paper leaves levels[lv].paper with passed:false and opens nothing.
export function levelIsBehind(storedPassed: boolean, heldPaper: boolean, unitsFinished: boolean,
                              placement: boolean): boolean {
    // A placement pass puts the level behind the learner without a paper and without its units:
    // that is what placement means, and it is the one state where this rule must not ask for work.
    if (placement) return true;
    if (storedPassed) return true;
    return heldPaper && unitsFinished;
}
