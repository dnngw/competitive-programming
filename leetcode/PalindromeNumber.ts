function isPalindrome(x: number): boolean {
    const arr: string = x.toString();
    const arrReverse: string[] = arr.split("").reverse();
    const arrFinal = arrReverse.join("");

    if(Number(arr) === Number(arrFinal)){
        return true;
    }else{
        return false;
    }
};