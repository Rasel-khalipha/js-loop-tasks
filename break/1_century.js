/* 

Write a loop 1 to 200. Use break to exit the loop once you find 100.

*/
/*programming hero*/

let number = 1;
while (number <= 200) {
	console.log("Checking number:", number);
	if (number >= 100) {
		break;
	}
	number++;
	console.log(number);
}

/*end*/

for (let i = 1; i <= 200; i++) {
	if (i >= 100) {
		break;
	}
	console.log(i);
}
/*end*/
