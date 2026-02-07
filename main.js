'use strict';
// 時間を表示する要素の変数
const hours = document.getElementById('hours');
const minutes = document.getElementById('minutes');
const seconds = document.getElementById('seconds');
const tens = document.getElementById('tens');

// ボタン要素の変数
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// 状態を管理する変数
let timerId;
let elapsedMs = 0;

// 時間表示の書き換え
let updateTimeDisplay = () => {
  const t = Math.floor((elapsedMs / 100) % 10);
  const s = Math.floor((elapsedMs / 1000) % 60);
  const m = Math.floor((elapsedMs / 1000 / 60) % 60);
  const h = Math.floor(elapsedMs / 1000 / 60 / 60);

  tens.textContent = t;
  seconds.textContent = s;
  minutes.textContent = m;
  hours.textContent = h;  
}

// スタートボタンの処理
startBtn.addEventListener('click', () => {
  startBtn.disabled = true;
  stopBtn.disabled = false;
  resetBtn.disabled = false; 
  
  timerId = setInterval(() => {
    elapsedMs += 100;
    updateTimeDisplay();
  }, 100);
})

// ストップボタンの処理
stopBtn.addEventListener('click', () => {
  clearInterval(timerId);

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = false;
});

// リセットボタンの処理
resetBtn.addEventListener('click', () => {
  clearInterval(timerId);

  elapsedMs = 0;

  updateTimeDisplay();

  timerId = null;

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = true;
});