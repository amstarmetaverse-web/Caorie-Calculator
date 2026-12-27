const form = document.getElementById('calculator-form');
if (!form) {
  // The calculator script is shared safely across both pages.
} else {
const results = document.getElementById('results');
const errorMessage = document.getElementById('error-message');

function calories(value) {
  return Math.round(value / 50) * 50;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const age = Number(document.getElementById('age').value);
  const height = Number(document.getElementById('height').value);
  const weight = Number(document.getElementById('weight').value);
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const activity = Number(document.querySelector('input[name="activity"]:checked').value);

  if (!age || !height || !weight || age < 13 || age > 120 || height < 100 || height > 250 || weight < 30 || weight > 300) {
    errorMessage.textContent = 'Please enter an age, height, and weight within the ranges shown.';
    return;
  }

  errorMessage.textContent = '';
  const bmr = gender === 'male'
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;
  const maintenance = calories(bmr * activity);
  document.getElementById('maintain-result').textContent = maintenance.toLocaleString();
  document.getElementById('lose-result').textContent = Math.max(1200, maintenance - 500).toLocaleString();
  document.getElementById('gain-result').textContent = (maintenance + 300).toLocaleString();
  results.hidden = false;
  results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('edit-button').addEventListener('click', () => {
  results.hidden = true;
  document.getElementById('age').focus();
});
}
