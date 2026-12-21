let arr = [10,30,80,80,40,5,50,50,60,0,0,0,0,-1,-2,-3,-4,-5];
let n = arr.length;
function largestAndSmallest(arr){
    let large = 0;
    let small = arr[0];
    for(let i=0;i<n;i++){
        if(arr[i] > large){
            large = arr[i];
        }
        if(arr[i] < small){
            small = arr[i];
        }
    }
    return [large,small];
}

// let answer = largestAndSmallest(arr);
// console.log(`largest ele:${answer[0]},smallest ele:${answer[1]}`);

function sumAndAvg(arr){
    let sum = 0;
    for(let i=0;i<n;i++){
        sum += arr[i];
    }
    let avg = sum/n;
    return [sum,avg];
}

// let answer = sumAndAvg(arr);
// console.log(`Sum:${answer[0]}\nAverage:${answer[1]}`);

function seprateOddEven(arr){
    let odd = [];
    let even = [];
    for(let i=0;i<n;i++){
        if(arr[i]%2 === 0){
            even.push(arr[i]);
        }else{
            odd.push(arr[i]);
        }
    }
    return [odd,even];
}
// let answer = seprateOddEven(arr);
// console.log(`Odd elements:${answer[0]}\nEven elements:${answer[1]}`);

function countEle(arr){
    let pos = 0;
    let neg = 0;
    let zero = 0;
    for(let i=0;i<n;i++){
        if(arr[i] > 0){
            pos+=1;
        }else if(arr[i] < 0){
            neg+=1;
        }else{
            zero+=1;
        }
    }
    return [neg,zero,pos];
}

// let answer = countEle(arr);
// console.log(`No of. Negative Elements:${answer[0]}\nNo of. Zero Elements:${answer[1]}\nNo of. Positive Element:${answer[2]}`);

function reverseArr(arr){
    let newArr = [];
    for(let i=n-1;i>=0;i--){
        newArr.push(arr[i]);
    }
    return newArr;
}
// console.log(`reversed array:${reverseArr(arr)}`);

function secondLargest(arr){
    let first = 0;
    let second = 0;
    for(let i =0;i<n;i++){
        if(first < arr[i]){
            first = arr[i];
        }
    }
    for(let i=0;i<n;i++){
        if(second < arr[i] && first > arr[i]){
            second = arr[i];
        }
    }
    return second;
}
// console.log(`second largest element:${secondLargest(arr)}`);

function secondSmallest(arr){
    let first = arr[0];
    let second = arr[0];
    for(let i=0;i<n;i++){
        if(arr[i] < first){
            first = arr[i];
        }
    }
    for(let i=0;i<n;i++){
        if(arr[i] < second && arr[i] > first){
            second = arr[i];
        }
    }
    return second;
}
// console.log(`second smallest element:${secondSmallest(arr)}`);

function counting(arr){
    let count = 0;
    let num = Number(prompt("enter a number:"));
    for(let i=0;i<n;i++){
        if(arr[i] === num){
            count++;
        }
    }
    return count;
}
// console.log(`the number of times given number appears is:${counting(arr)}`);

function commonEle(arr1,arr2){
    let newArr = [];
    for(let i=0;i<arr1.length;i++){
        let curr = arr1[i];
        let isSit = false;
        for(let j=0;j<newArr.length;j++){
            if(curr === newArr[j]){
                isSit = true;
            }
        }
        if(!isSit){
            for(let j=0;j<arr2.length;j++){
                if(curr === arr2[j]){
                    newArr.push(curr);
                    break;
                }
            }
        }
    }
    return newArr;
}

// console.log(`common elements:${commonEle(arr,[10,20,30,40,50,60,70,80,0,-1])}`);

function uniqueAndDuplicate(arr){
    let dup = [];
    let uni = [];
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(arr[j] === curr){
                count++;
            }
        }
        if(count>1){
            let single = false;
            for(let i=0;i<dup.length;i++){
                if(curr === dup[i]){
                    single = true;
                }
            }
            if(!single){
                dup.push(curr);
            }
        }else{
            uni.push(curr);
        }
    }
    return [dup,uni];
}
// let answer = uniqueAndDuplicate(arr);
// console.log(`Array of duplicate elements:${answer[0]}\nArray of unique elements:${answer[1]}`);

function onlyDup(arr){
    let dup = [];
    for(let i=0;i<n;i++){
        let count = 0;
        let curr = arr[i];
        for(let j=0;j<n;j++){3
            if(arr[j] === curr){
                count++;
            }
        }
        if(count > 1){
            let there = false;
            for(let k=0;k<dup.length;k++){
                if(dup[k]===curr){
                    there = true;
                }
            }
            if(!there){
                dup.push(curr);
            }
        }
    }
    return dup;
}
// console.log(`duplicate elements without repitition:${onlyDup(arr)}`);

function onlyOnes(arr){
    let ones = [];
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(curr === arr[j]){
                count++;
            }
        }
        if(count===1){
            ones.push(curr);
        }
    }
    return ones;
}

// console.log(`Elements that appeared only ones:${onlyOnes(arr)}`);

function frequency(arr){
    let newArr = [];
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let there = false;
        for(let j=0;j<newArr.length;j++){
            if(curr===newArr[j]){
                there = true;
            }
        }
        if(!there){
            newArr.push(curr);
        }
    }

    for(let i=0;i<newArr.length;i++){
        let curr = newArr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(curr===arr[j]){
                count++;
            }
        }
        console.log(`frequency of ${curr} is: ${count}`);
    }
}

// frequency(arr);

function mostFreq(arr){
    let most = 0;
    let max = 0;
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(curr===arr[j]){
                count++;
            }
        }
        if(count > max){
            max = count;
            most = curr;
        }
    }
    return most;
}
// console.log(`most freq element is:${mostFreq(arr)}`);

function firstRepeating(arr){
    let repeat = 0;
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(curr===arr[j]){
                count++;
            }
        }
        if(count>1){
            repeat = curr;
            break;
        }
    }
    return repeat;
}
// console.log(`first repeating element:${firstRepeating(arr)}`);

function firstNonRepeat(arr){
    let nonRepeat = 0;
    for(let i=0;i<n;i++){
        let curr = arr[i];
        let count = 0;
        for(let j=0;j<n;j++){
            if(arr[j]===curr){
                count++;
            }
        }
        if(count===1){
            nonRepeat = curr;
            break;
        }
    }
    return nonRepeat;
}
// console.log(`first non-repeating element:${firstNonRepeat(arr)}`);

function zeroToEnd(arr){
    let newArr = [n];
    let j = 0;
    for(let i=0;i<n;i++){
        if(arr[i]!==0){
            newArr[j] = arr[i];
            j++;
        }
    }
    while(j<n){
        newArr[j] = 0;
        j++;
    }
    return newArr;
}
// console.log(`after moving zeros at end:${zeroToEnd(arr)}`);

function arrToRight(arr){
    let first = arr[n-1];
    for(let i=n-1;i>0;i--){
        arr[i] = arr[i-1];
    }
    arr[0] = first;

}
arrToRight(arr);
console.log(`moved one right shift to the array:${arr}`);