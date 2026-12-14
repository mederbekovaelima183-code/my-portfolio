document.getElementById('year').textContent = new Date().getFullYear();
requestAnimationFrame(function () { document.body.classList.add('ready'); });
