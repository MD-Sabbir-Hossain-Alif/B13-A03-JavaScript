//* Problem - 5 Solution:
//  TODO: Upcoming Gono Vote

function gonoVote(array) {
    if(Array.isArray(array)){
        let haVote = 0;
        let naVote = 0;
        for (const vote of array) {
            if (vote === "ha") {
                haVote++;
            } else if (vote === "na") {
                naVote++;
            }
        }
        if (haVote > naVote) {
            return true;
        } else if (haVote < naVote) {
            return false;
        }
        else if(haVote === naVote){
            return "equal";
        }
    }
    return "Invalid";
}
console.log(gonoVote(["ha", "na", "nh", "ha"]));