const foxContainer = document.getElementById('fox-container');
const foxHead = document.getElementById('fox-head');
const foxFace = document.getElementById('fox-face');
const irisGroup = document.getElementById('iris-group');

document.addEventListener('pointermove', (event) => {
  const rect = foxContainer.getBoundingClientRect();
  const foxCenterX = rect.left + rect.width / 2;
  const foxCenterY = rect.top + rect.height / 2;

  const deltaX = event.clientX - foxCenterX;
  const deltaY = event.clientY - foxCenterY;

  const angle = Math.atan2(deltaY, deltaX);
  const maxDistance = Math.min(Math.hypot(deltaX, deltaY) / 25, 1);

  const headX = Math.cos(angle) * maxDistance * 4;
  const headY = Math.sin(angle) * maxDistance * 3;
  const headRotate = headX * 0.6;

  const faceX = Math.cos(angle) * maxDistance * 6;
  const faceY = Math.sin(angle) * maxDistance * 4;

  const irisX = Math.cos(angle) * maxDistance * 4.5;
  const irisY = Math.sin(angle) * maxDistance * 4.5;

  foxHead.style.transform = `translate(${headX}px, ${headY}px) rotate(${headRotate}deg)`;
  foxFace.style.transform = `translate(${faceX}px, ${faceY}px)`;
  irisGroup.style.transform = `translate(${irisX}px, ${irisY}px)`;
});
