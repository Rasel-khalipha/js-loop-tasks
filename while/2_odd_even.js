/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */

/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */

/*programming hero*/

let oddNumbers = 61;
while (oddNumbers <= 100) {
	if (oddNumbers % 2 === 1) {
		console.log("Odd Number:", oddNumbers);
	}
	oddNumbers++;
}

// subtask-2

let evenNumbers = 78;
while (evenNumbers <= 98) {
	if (evenNumbers % 2 === 0) {
		console.log("Even Number:", evenNumbers);
	}
	evenNumbers++;
}
