const outputElement = document.getElementById('output');
if (outputElement) {
    const originalLog = console.log;
    console.log = (...args) => {
        outputElement.textContent += args.join(' ') + '\n';
        originalLog.apply(console, args);
    };
}

// Even or Odd
let numEvenOdd = 7;
if (numEvenOdd % 2 === 0) {
    console.log(numEvenOdd + " is Even");
} else {
    console.log(numEvenOdd + " is Odd");
}

// Maximum of Two Numbers
let maxA = 15, maxB = 25;
if (maxA > maxB) {
    console.log("Max of two is: " + maxA);
} else {
    console.log("Max of two is: " + maxB);
}

// Maximum of Three Numbers
let max3A = 10, max3B = 25, max3C = 15;
if (max3A >= max3B && max3A >= max3C) {
    console.log("Max of three is: " + max3A);
} else if (max3B >= max3A && max3B >= max3C) {
    console.log("Max of three is: " + max3B);
} else {
    console.log("Max of three is: " + max3C);
}

// Second Maximum of Three Numbers
let secA = 10, secB = 25, secC = 15;
let secondMax;
if ((secA > secB && secA < secC) || (secA < secB && secA > secC)) {
    secondMax = secA;
} else if ((secB > secA && secB < secC) || (secB < secA && secB > secC)) {
    secondMax = secB;
} else {
    secondMax = secC;
}
console.log("Second Maximum of three is: " + secondMax);

// Reverse of a Number
let numRev = 1234;
let rev = 0;
while (numRev > 0) {
    let rem = numRev % 10;
    rev = (rev * 10) + rem;
    numRev = Math.floor(numRev / 10);
}
console.log("Reverse is: " + rev);

// Sum of Digits
let numSumDigits = 1234;
let sumDigits = 0;
while (numSumDigits > 0) {
    let rem = numSumDigits % 10;
    sumDigits += rem;
    numSumDigits = Math.floor(numSumDigits / 10);
}
console.log("Sum of digits: " + sumDigits);

// Count of Digits
let numCountDigits = 12345;
let countDigits = 0;
while (numCountDigits > 0) {
    countDigits++;
    numCountDigits = Math.floor(numCountDigits / 10);
}
console.log("Count of digits: " + countDigits);

// Largest Digit
let numLargeDigit = 3947;
let maxDigit = 0;
while (numLargeDigit > 0) {
    let rem = numLargeDigit % 10;
    if (rem > maxDigit) {
        maxDigit = rem;
    }
    numLargeDigit = Math.floor(numLargeDigit / 10);
}
console.log("Largest digit: " + maxDigit);

// Smallest Digit
let numSmallDigit = 3947;
let minDigit = 9; // Starting with the maximum possible single digit value
while (numSmallDigit > 0) {
    let rem = numSmallDigit % 10;
    if (rem < minDigit) {
        minDigit = rem;
    }
    numSmallDigit = Math.floor(numSmallDigit / 10);
}
console.log("Smallest digit: " + minDigit);

// Factorial
let numFact = 5;
let fact = 1;
for (let i = 1; i <= numFact; i++) {
    fact *= i;
}
console.log("Factorial is: " + fact);

// Fibonacci Series
let fibN = 8;
let t1 = 0, t2 = 1;
console.log("Fibonacci Series up to " + fibN + " terms:");
for (let i = 1; i <= fibN; i++) {
    console.log(t1);
    let nextTerm = t1 + t2;
    t1 = t2;
    t2 = nextTerm;
}

// Prime Number
let numPrime = 17;
let isPrime = true;
if (numPrime <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.floor(numPrime / 2); i++) {
        if (numPrime % i === 0) {
            isPrime = false;
            break;
        }
    }
}
console.log(numPrime + (isPrime ? " is Prime" : " is not Prime"));

// Palindrome Number
let numPal = 121;
let originalPal = numPal;
let revPal = 0;
while (numPal > 0) {
    let rem = numPal % 10;
    revPal = (revPal * 10) + rem;
    numPal = Math.floor(numPal / 10);
}
if (originalPal === revPal) {
    console.log(originalPal + " is a Palindrome");
} else {
    console.log(originalPal + " is not a Palindrome");
}

// Armstrong Number
let numArm = 153;
let originalArm = numArm;
let sumArm = 0;

// Step A: Count digits
let tempArm = numArm;
let digitsArm = 0;
while (tempArm > 0) {
    digitsArm++;
    tempArm = Math.floor(tempArm / 10);
}

// Step B: Sum powers of digits
tempArm = numArm;
while (tempArm > 0) {
    let rem = tempArm % 10;
    sumArm += Math.pow(rem, digitsArm);
    tempArm = Math.floor(tempArm / 10);
}
if (sumArm === originalArm) {
    console.log(originalArm + " is an Armstrong number");
} else {
    console.log(originalArm + " is not an Armstrong number");
}

// Perfect Number
let numPerfect = 6;
let sumPerfect = 0;
for (let i = 1; i < numPerfect; i++) {
    if (numPerfect % i === 0) {
        sumPerfect += i;
    }
}
if (sumPerfect === numPerfect) {
    console.log(numPerfect + " is a Perfect Number");
} else {
    console.log(numPerfect + " is not a Perfect Number");
}

// Strong Number
let numStrong = 145;
let originalStrong = numStrong;
let sumStrong = 0;
while (numStrong > 0) {
    let rem = numStrong % 10;
    let factTemp = 1;
    for (let i = 1; i <= rem; i++) {
        factTemp *= i;
    }
    sumStrong += factTemp;
    numStrong = Math.floor(numStrong / 10);
}
if (sumStrong === originalStrong) {
    console.log(originalStrong + " is a Strong Number");
} else {
    console.log(originalStrong + " is not a Strong Number");
}

// Neon Number
let numNeon = 9;
let sqNeon = numNeon * numNeon;
let sumNeon = 0;
while (sqNeon > 0) {
    sumNeon += sqNeon % 10;
    sqNeon = Math.floor(sqNeon / 10);
}
if (sumNeon === numNeon) {
    console.log(numNeon + " is a Neon Number");
} else {
    console.log(numNeon + " is not a Neon Number");
}

// Harshad/Niven Number
let numHarshad = 18;
let originalHarshad = numHarshad;
let sumHarshad = 0;
while (numHarshad > 0) {
    sumHarshad += numHarshad % 10;
    numHarshad = Math.floor(numHarshad / 10);
}
if (originalHarshad % sumHarshad === 0) {
    console.log(originalHarshad + " is a Harshad Number");
} else {
    console.log(originalHarshad + " is not a Harshad Number");
}

// Automorphic Number
let numAuto = 25;
let sqAuto = numAuto * numAuto;
let isAutomorphic = true;
let tempAuto = numAuto;
while (tempAuto > 0) {
    if (tempAuto % 10 !== sqAuto % 10) {
        isAutomorphic = false;
        break;
    }
    tempAuto = Math.floor(tempAuto / 10);
    sqAuto = Math.floor(sqAuto / 10);
}
if (isAutomorphic) {
    console.log(numAuto + " is an Automorphic Number");
} else {
    console.log(numAuto + " is not an Automorphic Number");
}

// Duck Number
let duckStr = "1023";
let isDuck = false;
if (duckStr.charAt(0) !== '0') {
    for (let i = 1; i < duckStr.length; i++) {
        if (duckStr.charAt(i) === '0') {
            isDuck = true;
            break;
        }
    }
}
if (isDuck) {
    console.log(duckStr + " is a Duck Number");
} else {
    console.log(duckStr + " is not a Duck Number");
}

// Spy Number
let numSpy = 1124;
let sumSpy = 0;
let prodSpy = 1;
while (numSpy > 0) {
    let rem = numSpy % 10;
    sumSpy += rem;
    prodSpy *= rem;
    numSpy = Math.floor(numSpy / 10);
}
if (sumSpy === prodSpy) {
    console.log("It is a Spy Number");
} else {
    console.log("It is not a Spy Number");
}

// Sunny Number
let numSunny = 8;
let nextSunny = numSunny + 1;
let isSunny = false;
for (let i = 1; i * i <= nextSunny; i++) {
    if (i * i === nextSunny) {
        isSunny = true;
        break;
    }
}
if (isSunny) {
    console.log(numSunny + " is a Sunny Number");
} else {
    console.log(numSunny + " is not a Sunny Number");
}

// Peterson Number
let numPeter = 145;
let originalPeter = numPeter;
let sumPeter = 0;
while (numPeter > 0) {
    let rem = numPeter % 10;
    let factTemp = 1;
    for (let i = 1; i <= rem; i++) {
        factTemp *= i;
    }
    sumPeter += factTemp;
    numPeter = Math.floor(numPeter / 10);
}
if (sumPeter === originalPeter) {
    console.log(originalPeter + " is a Peterson Number");
} else {
    console.log(originalPeter + " is not a Peterson Number");
}

// Disarium Number
let numDis = 135;
let originalDis = numDis;
let lenDis = 0;
let tempDis = numDis;
while (tempDis > 0) {
    lenDis++;
    tempDis = Math.floor(tempDis / 10);
}
let sumDis = 0;
tempDis = numDis;
while (tempDis > 0) {
    let rem = tempDis % 10;
    sumDis += Math.pow(rem, lenDis);
    lenDis--;
    tempDis = Math.floor(tempDis / 10);
}
if (sumDis === originalDis) {
    console.log(originalDis + " is a Disarium Number");
} else {
    console.log(originalDis + " is not a Disarium Number");
}

// Trimorphic Number
let numTri = 25;
let cubeTri = numTri * numTri * numTri;
let isTrimorphic = true;
let tempTri = numTri;
while (tempTri > 0) {
    if (tempTri % 10 !== cubeTri % 10) {
        isTrimorphic = false;
        break;
    }
    tempTri = Math.floor(tempTri / 10);
    cubeTri = Math.floor(cubeTri / 10);
}
if (isTrimorphic) {
    console.log(numTri + " is a Trimorphic Number");
} else {
    console.log(numTri + " is not a Trimorphic Number");
}

// Emirp Number
let numEmirp = 13;
let originalEmirp = numEmirp;
let isP1 = true, isP2 = true;
for (let i = 2; i <= Math.floor(numEmirp / 2); i++) {
    if (numEmirp % i === 0) isP1 = false;
}
let revEmirp = 0;
while (numEmirp > 0) {
    revEmirp = (revEmirp * 10) + (numEmirp % 10);
    numEmirp = Math.floor(numEmirp / 10);
}
for (let i = 2; i <= Math.floor(revEmirp / 2); i++) {
    if (revEmirp % i === 0) isP2 = false;
}
if (isP1 && isP2 && originalEmirp !== revEmirp) {
    console.log(originalEmirp + " is an Emirp Number");
} else {
    console.log(originalEmirp + " is not an Emirp Number");
}

// Happy Number
let numHappy = 19;
let sumHappy = numHappy;
while (sumHappy !== 1 && sumHappy !== 4) {
    let tempH = sumHappy;
    sumHappy = 0;
    while (tempH > 0) {
        let rem = tempH % 10;
        sumHappy += rem * rem;
        tempH = Math.floor(tempH / 10);
    }
}
if (sumHappy === 1) {
    console.log("Happy Number");
} else {
    console.log("Not a Happy Number");
}

// Abundant Number
let numAbund = 12;
let sumAbund = 0;
for (let i = 1; i < numAbund; i++) {
    if (numAbund % i === 0) sumAbund += i;
}
if (sumAbund > numAbund) {
    console.log(numAbund + " is an Abundant Number");
} else {
    console.log(numAbund + " is not an Abundant Number");
}

// Deficient Number
let numDef = 15;
let sumDef = 0;
for (let i = 1; i < numDef; i++) {
    if (numDef % i === 0) sumDef += i;
}
if (sumDef < numDef) {
    console.log(numDef + " is a Deficient Number");
} else {
    console.log(numDef + " is not a Deficient Number");
}

// Decimal to Binary
let decToBinNum = 10;
let binResult = "";
while (decToBinNum > 0) {
    binResult = (decToBinNum % 2) + binResult;
    decToBinNum = Math.floor(decToBinNum / 2);
}
console.log("Decimal to Binary: " + binResult);

// Binary to Decimal
let binToDecNum = 1010;
let decResult = 0;
let baseBinToDec = 1;
while (binToDecNum > 0) {
    let rem = binToDecNum % 10;
    decResult += rem * baseBinToDec;
    baseBinToDec = baseBinToDec * 2;
    binToDecNum = Math.floor(binToDecNum / 10);
}
console.log("Binary to Decimal: " + decResult);

// Decimal to Octal
let decToOctNum = 45;
let octResult = "";
while (decToOctNum > 0) {
    octResult = (decToOctNum % 8) + octResult;
    decToOctNum = Math.floor(decToOctNum / 8);
}
console.log("Decimal to Octal: " + octResult);

// Decimal to Hexadecimal
let decToHexNum = 254;
let hexMapping = "0123456789ABCDEF";
let hexResult = "";
while (decToHexNum > 0) {
    let rem = decToHexNum % 16;
    hexResult = hexMapping.charAt(rem) + hexResult;
    decToHexNum = Math.floor(decToHexNum / 16);
}
console.log("Decimal to Hexadecimal: " + hexResult);

// Binary to Octal
let binToOctNum = 110010;
let d1 = 0, b1 = 1;
while (binToOctNum > 0) {
    d1 += (binToOctNum % 10) * b1;
    b1 *= 2;
    binToOctNum = Math.floor(binToOctNum / 10);
}
let o1 = "";
while (d1 > 0) {
    o1 = (d1 % 8) + o1;
    d1 = Math.floor(d1 / 8);
}
console.log("Binary to Octal: " + o1);

// Binary to Hexadecimal
let binToHexNum = 11111110;
let d2 = 0, b2 = 1;
while (binToHexNum > 0) {
    d2 += (binToHexNum % 10) * b2;
    b2 *= 2;
    binToHexNum = Math.floor(binToHexNum / 10);
}
let hChars2 = "0123456789ABCDEF";
let h2 = "";
while (d2 > 0) {
    h2 = hChars2.charAt(d2 % 16) + h2;
    d2 = Math.floor(d2 / 16);
}
console.log("Binary to Hexadecimal: " + h2);

// Octal to Binary
let octToBinNum = 62;
let d3 = 0, b3 = 1;
while (octToBinNum > 0) {
    d3 += (octToBinNum % 10) * b3;
    b3 *= 8;
    octToBinNum = Math.floor(octToBinNum / 10);
}
let bin3 = "";
while (d3 > 0) {
    bin3 = (d3 % 2) + bin3;
    d3 = Math.floor(d3 / 2);
}
console.log("Octal to Binary: " + bin3);

// Octal to Decimal
let octToDecNum = 62;
let decFromOct = 0;
let baseOctToDec = 1;
while (octToDecNum > 0) {
    let rem = octToDecNum % 10;
    decFromOct += rem * baseOctToDec;
    baseOctToDec = baseOctToDec * 8;
    octToDecNum = Math.floor(octToDecNum / 10);
}
console.log("Octal to Decimal: " + decFromOct);

// Octal to Hexadecimal
let octToHexNum = 376;
let d4 = 0, b4 = 1;
while (octToHexNum > 0) {
    d4 += (octToHexNum % 10) * b4;
    b4 *= 8;
    octToHexNum = Math.floor(octToHexNum / 10);
}
let hChars4 = "0123456789ABCDEF";
let h4 = "";
while (d4 > 0) {
    h4 = hChars4.charAt(d4 % 16) + h4;
    d4 = Math.floor(d4 / 16);
}
console.log("Octal to Hexadecimal: " + h4);

// Hexadecimal to Binary
let hexToBinStr = "FE";
let hChars5 = "0123456789ABCDEF";
let d5 = 0;
for (let i = 0; i < hexToBinStr.length; i++) {
    let char = hexToBinStr.charAt(i);
    let val = hChars5.indexOf(char);
    d5 = d5 * 16 + val;
}
let bin5 = "";
while (d5 > 0) {
    bin5 = (d5 % 2) + bin5;
    d5 = Math.floor(d5 / 2);
}
console.log("Hexadecimal to Binary: " + bin5);

// Hexadecimal to Decimal
let hexToDecStr = "1A";
let hChars6 = "0123456789ABCDEF";
let d6 = 0;
for (let i = 0; i < hexToDecStr.length; i++) {
    let char = hexToDecStr.charAt(i);
    let val = hChars6.indexOf(char);
    d6 = (d6 * 16) + val;
}
console.log("Hexadecimal to Decimal: " + d6);

// Hexadecimal to Octal
let hexToOctStr = "1A";
let hChars7 = "0123456789ABCDEF";
let d7 = 0;
for (let i = 0; i < hexToOctStr.length; i++) {
    let char = hexToOctStr.charAt(i);
    let val = hChars7.indexOf(char);
    d7 = d7 * 16 + val;
}
let o7 = "";
while (d7 > 0) {
    o7 = (d7 % 8) + o7;
    d7 = Math.floor(d7 / 8);
}
console.log("Hexadecimal to Octal: " + o7);