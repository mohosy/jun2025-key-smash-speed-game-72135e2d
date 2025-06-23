var lines = [
  'coding at midnight with snack power',
  'small projects every day level up fast',
  'html css js and good playlist energy',
  'debug then dance then debug again',
  'ship it then improve it tomorrow'
];

var targetEl = document.getElementById('target');
var typedInput = document.getElementById('typed');
var newRoundBtn = document.getElementById('new-round');
var checkBtn = document.getElementById('check');
var resultEl = document.getElementById('result');
var bestEl = document.getElementById('best');

var startTime = 0;
var activeLine = '';
var bestWpm = parseInt(localStorage.getItem('key-smash-best') || '0', 10);
if (isNaN(bestWpm)) bestWpm = 0;
bestEl.textContent = bestWpm;

newRoundBtn.onclick = function () {
  var randomIndex = Math.floor(Math.random() * lines.length);
  activeLine = lines[randomIndex];
  targetEl.textContent = activeLine;
  typedInput.value = '';
  typedInput.focus();
  resultEl.textContent = 'Go! type the line and then click check score.';
  startTime = Date.now();
};

checkBtn.onclick = function () {
  if (!activeLine) {
    resultEl.textContent = 'start a round first';
    return;
  }

  var typed = typedInput.value.trim();
  var target = activeLine.trim();

  if (typed !== target) {
    var correctChars = countCorrectChars(typed, target);
    resultEl.textContent = 'Not exact yet. Correct chars: ' + correctChars + '/' + target.length;
    return;
  }

  var seconds = (Date.now() - startTime) / 1000;
  if (seconds <= 0) seconds = 0.1;

  var words = target.split(' ').length;
  var minutes = seconds / 60;
  var wpm = Math.round(words / minutes);

  resultEl.textContent = 'Perfect. Time: ' + seconds.toFixed(1) + 's | WPM: ' + wpm;

  if (wpm > bestWpm) {
    bestWpm = wpm;
    bestEl.textContent = bestWpm;
    localStorage.setItem('key-smash-best', String(bestWpm));
    resultEl.textContent += ' (new best)';
  }
};

function countCorrectChars(a, b) {
  var count = 0;
  var n = Math.min(a.length, b.length);
  for (var i = 0; i < n; i++) {
    if (a[i] === b[i]) count++;
  }
  return count;
}
