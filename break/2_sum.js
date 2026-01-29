/* 
Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
*/

let sum = 0;
let num = 1;
while (num <= 200) {
	sum += num;
	if (sum >= 100) {
		break;
	}
	console.log("Current number:", num, "Current sum:", sum);
	num++;
}
console.log("Sum:", sum);
