class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const encoded = [];
        for (const str of strs){
            encoded.push(`${str.length}#${str}`);
        }
        return encoded.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decoded = []
        let x = "";
        for (let i=0; i<str.length; i++){
            // the first chars are going to be numbers
            // take the numbers until we hit a #
            if (str[i] == `#`){
                x = Number(x)
                // take the next x numbers & make it a separate string
                let result = str.substring((i+1), i+1+x)
                decoded.push(result)
                // update i
                i+= x
                x = 0;
            } else {
                x += str[i]
            }

        }
        return decoded
    }
}
