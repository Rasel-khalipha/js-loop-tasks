/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/

let num = 1;
while (num <= 100) {
	let j = 1;
	while (j * j <= num) {
		if (j * j === num && num !== 1) {
			console.log("First square number found:", num);
			break;
		}
		j++;
	}
	if (j * j === num) {
		break;
	}
	num++;
}
