/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */

/*programming hero*/

// subtask-1

let oddSum = 0;

for (let i = 91; i <= 129; i++) {
	if (i % 2 === 1) {
		oddSum += i;
	}
}
console.log("Sum of odd numbers from 91 to 129 is:", oddSum);

// subtask-2

let evenSum = 0;
for (let i = 51; i <= 85; i++) {
	if (i % 2 === 0) {
		evenSum += i;
	}
}
console.log("Sum of even numbers from 51 to 85 is:", evenSum);
/*end*/
