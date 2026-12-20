// 刷牙示範與暫停控制
(function () {
  const root = document.getElementById('brushing');
  if (!root || root.dataset.brushReady) return;
  root.dataset.brushReady = '1';
  const choices = root.querySelectorAll('.brush-option');
  const copy = root.querySelector('.brush-copy');
  const title = root.querySelector('#brush-svg-title');
  const play = root.querySelector('.brush-motion');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const directions = [
    ['牙齒與牙齦交界','刷毛朝牙齦傾斜約 45 度，小幅度來回輕刷。'],
    ['矯正器上緣','刷毛朝下，對準矯正器上方的縫隙，左右輕刷。'],
    ['矯正器下緣','刷毛朝上，沿著矯正器下方的縫隙，左右輕刷。'],
    ['矯正器正面','刷毛正對矯正器，每兩顆牙一起來回刷兩次。']
  ];
  choices.forEach((button,i) => button.addEventListener('click',() => {
    root.dataset.brushStep=String(i+1);
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    const [name,detail] = directions[i];
    const label = document.createElement('b');
    label.textContent = name;
    copy.replaceChildren(label,document.createTextNode('　'+detail));
    title.textContent = '上排門牙，'+name+'。'+detail;
  }));
  function setPaused(paused) {
    root.toggleAttribute('data-brush-paused',paused);
    root.toggleAttribute('data-brush-play',!paused);
    const name = paused ? '播放' : '暫停';
    play.setAttribute('aria-label',name+'刷牙動畫');
    play.querySelector('span').textContent = name+'動畫';
    play.querySelector('path').setAttribute('d',paused?'M3 1L14 8 3 15Z':'M3 2h4v12H3zM9 2h4v12H9z');
  }
  setPaused(motion.matches);
  play.addEventListener('click',()=>setPaused(!root.hasAttribute('data-brush-paused')));
  if (motion.addEventListener) motion.addEventListener('change',e=>{if(e.matches)setPaused(true)});
})();
