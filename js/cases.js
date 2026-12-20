// 案例卡片、角度與原有照片對照功能的連動
;(()=>{
  'use strict';
  const host = document.getElementById('smile-cards');
  const viewer = document.getElementById('case-gallery');
  if (!host || !viewer || host.children.length) return;
  const panelList = [...viewer.querySelectorAll('.case-panel[data-case]')];
  const angleButtons = [...viewer.querySelectorAll('.angles button[data-angle]')];
  if (!panelList.length || !angleButtons.length) return;
  const make = (tag, style, text) => {
    const e = document.createElement(tag);
    if (style) e.className = style;
    if (text) e.textContent = text;
    return e;
  };
  const tabs = make('div', 'sc-tabs');
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', '切換所有案例的拍攝角度');
  const grid = make('div', 'sc-grid');
  grid.id = 'sc-grid';
  const more = make('button', 'sc-more');
  more.type = 'button';
  more.setAttribute('aria-controls', grid.id);
  const back = make('a', 'sc-back', '← 返回案例分享');
  back.href = '#cases';
  viewer.append(back);
  let selected = angleButtons[0], expanded = false, previous = null;
  const cards = panelList.map(panel => {
    const id = panel.dataset.case;
    const caseName = '案例 ' + id.padStart(2,'0');
    const anchor = make('a','sc-case');
    anchor.href = '#p1-4';
    const photos = make('span','sc-pair');
    const copy = make('span','sc-row');
    const name = make('strong','sc-title',caseName);
    const tag = make('span','sc-tag');
    const link = make('span','sc-open','拖曳對照 →');
    copy.append(name, tag, link);
    anchor.append(photos, copy);
    grid.append(anchor);
    anchor.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      previous = anchor;
      viewer.querySelector('button[data-case="'+id+'"]').click();
      selected.click();
      viewer.querySelector('button[data-display="drag"]').click();
      requestAnimationFrame(() => {
        document.querySelector('#p1-4 > summary')?.focus({preventScroll:true});
      });
    });
    return {anchor, panel, tag, photos, caseName};
  });
  back.addEventListener('click', () => {
    requestAnimationFrame(() => {
      const target = previous && !previous.hidden ? previous : tabs.querySelector('[aria-pressed="true"]');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'nearest'});
    });
  });
  const makeTabs = angleButtons.map(source => {
    const el = make('button','',source.textContent);
    el.type = 'button';
    el.setAttribute('aria-controls',grid.id);
    el.onclick = () => {
      if (selected === source) return;
      selected = source;
      update();
    };
    tabs.append(el);
    return {el,source};
  });
  const first = 3;
  function update() {
    const angle = selected.dataset.angle;
    makeTabs.forEach(({el,source}) => el.setAttribute('aria-pressed',String(selected===source)));
    cards.forEach(({anchor, panel, tag, photos, caseName},i) => {
      anchor.hidden = !expanded && i>=first;
      if (anchor.hidden || photos.dataset.scAngle === angle) return;
      photos.dataset.scAngle = angle;
      photos.replaceChildren();
      tag.textContent = selected.textContent;
      anchor.setAttribute('aria-label',caseName+'，'+tag.textContent+'，拖曳對照矯正前後照片');
      panel.querySelectorAll('.comparison[data-angle="'+angle+'"] figure img').forEach((source,index) => {
        const half = make('span','sc-half');
        const img = make('img');
        img.alt = source.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = Number(source.getAttribute('width'));
        img.height = Number(source.getAttribute('height'));
        img.src = source.getAttribute('src');
        half.append(img, make('span','sc-caption',index ? '矯正後' : '矯正前'));
        photos.append(half);
      });
    });
    more.hidden = cards.length<=first;
    more.setAttribute('aria-expanded',String(expanded));
    more.textContent = expanded ? '收合案例　−' : '展開其餘 '+(cards.length-first)+' 組　＋';
  }
  more.onclick = () => {
    expanded = !expanded;
    update();
    if (expanded) {
      cards[first].anchor.focus({preventScroll:true});
      cards[first].anchor.scrollIntoView({block:'nearest'});
    } else {
      more.scrollIntoView({block:'nearest'});
    }
  };
  host.append(tabs,grid,more);
  update();
})();
