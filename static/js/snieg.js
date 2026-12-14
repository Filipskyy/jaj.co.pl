const canvas = document.getElementById('snowCanvas');
	const ctx = canvas.getContext('2d');
	let width, height, snowflakes = [];

	function resize() {
		width = canvas.width = window.innerWidth;
		height = canvas.height = window.innerHeight;
	}

	function createSnowflakes() {
		const count = 150; 
		snowflakes = [];
		for (let i = 0; i < count; i++) {
			snowflakes.push({
				x: Math.random() * width,
				y: Math.random() * height,
				r: Math.random() * 4 + 1,
				d: Math.random() * 1, // gęstość
				v: Math.random() * 2 + 1, // prędkość
				w: Math.random() * 2 - 1 // wiatr
			});
		}
	}

	function draw() {
		ctx.clearRect(0, 0, width, height);
		ctx.fillStyle = "white";
		ctx.beginPath();
		for (let i = 0; i < snowflakes.length; i++) {
			let p = snowflakes[i];
			ctx.moveTo(p.x, p.y);
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
		}
		ctx.fill();
		update();
	}

	function update() {
		for (let i = 0; i < snowflakes.length; i++) {
			let p = snowflakes[i];
			p.y += p.v;
			p.x += p.w;
			if (p.y > height) {
				snowflakes[i] = {x: Math.random() * width, y: -10, r: p.r, d: p.d, v: p.v, w: p.w};
			}
		}
	}

	function anim() {
		draw();
		requestAnimationFrame(anim);
	}

	window.addEventListener('resize', () => { resize(); createSnowflakes(); });
	resize();
	createSnowflakes();
	anim();