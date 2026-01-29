/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */
/***

Subtask-2:

Display sum of all the even numbers from 206 to 311.

 */

/*programming hero*/

let oddSum = 81;
let totalOddSum = 0;
while (oddSum <= 131) {
	if (oddSum % 2 === 1) {
		totalOddSum += oddSum;
	}
	oddSum++;
}
console.log("Sum of odd numbers from 81 to 131 is:", totalOddSum);

// subtask-2

let evenSum = 206;
let totalEvenSum = 0;
while (evenSum <= 311) {
	if (evenSum % 2 === 0) {
		totalEvenSum += evenSum;
	}
	evenSum++;
}
console.log("Sum of even numbers from 206 to 311 is:", totalEvenSum);
/*end*/