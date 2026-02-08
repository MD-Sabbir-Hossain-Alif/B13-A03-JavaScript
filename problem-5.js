//* Problem - 4 Solution:
//  TODO: Text Analyzer for an AI Company



function analyzeText(str) {
    if (typeof str === "string" && str.length !== 0 ) {
        const wordStr = str.split(" ");
        const cher = wordStr.join("");
        console.log(cher);
        console.log(cher.length)
        let letter = 0;
        let bigWord = wordStr[0];
        for (const word of wordStr) {
            letter += word.length;

            console.log(word);
            if(bigWord.length < word.length){
                bigWord = word;
            }
        }
//* hello
//? hello
//! hello
//** */
        const obj = {
            longwords: bigWord,
            token: letter
        }
        return obj;
    }
    return "Invalid"
}

console.log(analyzeText("I am a little honest person"));