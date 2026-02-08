//* Problem - 3 Solution:
//  TODO: BCS Final Score Calculator

function finalScore(omr) {
    if (typeof omr === "object" && !Array.isArray(omr)) {
        const right = omr.right;
        const wrong = omr.wrong;
        const skip = omr.skip;

        const total = right + wrong + skip;

        if (total >= 0 && total <= 100) {
            //here right mark = 1, so i don't need to multiply with 1;
            const rightMarks = right;
            const wrongMarks = wrong * 0.5;

            const finalMarks = rightMarks - wrongMarks;
            return Math.round(finalMarks);
        }
        return "Invalid";
    }
    return "Invalid";
}