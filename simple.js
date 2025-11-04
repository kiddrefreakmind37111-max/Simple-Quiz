function Submit() {
	const answers = {
		q1: '4',
		q2: '44',
		q3: '12'
	};
	let score = 0;
	let total = 3;
	const q1 = document.querySelector('input[name="q1"]:checked');
	const q2 = document.querySelector('input[name="q2"]:checked');
	const q3 = document.querySelector('input[name="q3"]:checked');
	if (q1 && q1.value === answers.q1) score++;
	if (q2 && q2.value === answers.q2) score++;
	if (q3 && q3.value === answers.q3) score++;
	document.getElementById('score').innerText = `Your score: ${score} / ${total}`;
}
