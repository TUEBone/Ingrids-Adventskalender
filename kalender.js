import './tuerchen-advent.js';
import { chapters } from './geschichte.js';

const cuts=[
 'M6 1 L3 2 1 5 1.5 12 4 15 7 14 9 11 8.5 4 6 1',
 'M2 5 L5 2 5.3 9 5 15 M2 15 L8 15',
 'M1 4 L3 2 7 1.5 9 4 7 8 2 13 1 15 9 14.5',
 'M1 3 L4 1.5 8 2 8 5 5 8 8 9 9 12 7 15 3 15 1 13',
 'M6 1 L1 10 9 10 M7 4 L6.5 15',
 'M9 2 L2 2.5 1.5 8 6 7 9 10 8 13 5 15 1 13',
 'M8 2 L5 1.5 2 5 1 10 2 13 5 15 8 13 9 10 6 8 2 9',
 'M1 2 L9 1.5 6 8 3 15',
 'M5 8 L2 5 2 2.5 6 1.5 8 4 7 7 3 9 1 12 3 15 7 15 9 12 7 9 5 8',
 'M8 8 L4 9 1 6 2 3 5 1.5 8 3 9 7 7 12 4 15 2 14'
];
function engrave(day){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  const digits=String(day);
  svg.setAttribute('viewBox','0 0 '+(digits.length*11)+' 17');
  svg.setAttribute('aria-hidden','true');
  [...digits].forEach((digit,index)=>{
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',cuts[Number(digit)]);
    path.setAttribute('transform','translate('+(index*11)+' 0)');
    svg.append(path);
  });
  return svg;
}

const coordinates = [[146, 519, -3, 8], [18, 110, 12, 11], [188, 273, 9, 8], [29, 523, -6, 11], [192, 585, -5, 9], [79, 207, 13, 8], [299, 488, -12, 12], [115, 266, 4, 7], [13, 354, 3, 12], [181, 535, -6, 8], [48, 259, -22, 8], [80, 588, -9, 9], [131, 551, 2, 8], [308, 278, -3, 11], [125, 597, -3, 10], [254, 551, 11, 12], [12, 312, 2, 10], [301, 558, 9, 13], [191, 617, -4, 11], [104, 573, 4, 8], [133, 651, 0, 13], [205, 643, -5, 11], [262, 650, -4, 12], [214, 678, 2, 14]];
const lightInk = new Set([3,8,11]);
const scene = document.querySelector('#scene');
const chapter = document.querySelector('#chapter');
const dayContent = document.querySelector('#door-content');
const story = document.querySelector('#story');
const storyButton = document.querySelector('#open-story');
const heading = document.querySelector('#heading');
const date = document.querySelector('#date');
const back = document.querySelector('#back');
const test = document.querySelector('#test');
const locked = document.querySelector('#locked');
const storageKey = 'ingrid-advent-2026';
const title = 'Die Straße der kleinen Lichter';
test.checked = new URLSearchParams(location.search).has('test');
let progress = { opened: {}, choices: {} };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.opened && saved?.choices) progress = saved;
} catch {}
const trialChoices = {};
let activeDoor, activeDay, testing, busy = false;
const save = () => {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
};
const pause = time => new Promise(resolve => setTimeout(resolve,
  matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : time
));

function showDay(available) {
  date.textContent = activeDay + '. Dezember';
  heading.textContent = available ? 'Türchen ' + activeDay : 'Benimm dich';
  back.textContent = '← Zum Kalender';
  story.hidden = true;
  story.replaceChildren();
  dayContent.hidden = false;
  storyButton.hidden = !available;
  storyButton.querySelector('small').textContent = available ? chapters[activeDay - 1].title : '';
  locked.hidden = available;
  locked.textContent = available ? '' : 'Es öffnet sich am ' + date.textContent + ' 2026.';
  if (!available) santaWarning(locked);
  showDailySaying(available ? activeDay : undefined);
  chapter.scrollTop = 0;
}
function addParagraph(text) {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  story.append(paragraph);
}
storyButton.onclick = () => {
  const entry = chapters[activeDay - 1];
  const choices = testing ? trialChoices : progress.choices;
  heading.textContent = entry.title;
  date.textContent = activeDay + '. Dezember · ' + title;
  back.textContent = '← Zum Türchen';
  dayContent.hidden = true;
  story.hidden = false;
  entry.paragraphs.forEach(addParagraph);
  if (entry.recall && Object.hasOwn(entry.recall.responses, choices[entry.recall.day])) {
    addParagraph(entry.recall.responses[choices[entry.recall.day]]);
  }
  if (entry.choice) {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = entry.choice.prompt;
    group.append(legend);
    const buttons = [...entry.choice.options, ''].map(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option || 'Ohne Auswahl';
      button.setAttribute('aria-pressed', String(option === (choices[activeDay] ?? '')));
      button.onclick = () => {
        if (option) choices[activeDay] = option;
        else delete choices[activeDay];
        for (const peer of buttons) peer.setAttribute('aria-pressed', String(peer === button));
        if (!testing) save();
      };
      return button;
    });
    group.append(...buttons);
    story.append(group);
  }
  chapter.scrollTop = 0;
  heading.focus({preventScroll:true});
};
function goBack() {
  if (!story.hidden) {
    showDay(true);
    storyButton.focus({preventScroll:true});
  } else {
    chapter.close();
  }
}
back.onclick = goBack;
chapter.addEventListener('cancel', event => { event.preventDefault(); goBack(); });
chapter.addEventListener('close', async () => {
  scene.style.transform = '';
  if (activeDoor.classList.contains('opening')) await pause(2000);
  activeDoor.classList.remove('opening');
  activeDoor.focus({preventScroll:true});
  busy = false;
  test.disabled = false;
});

coordinates.forEach(([x,y,angle,size],index) => {
  const day = index + 1;
  const left = x / 320;
  const top = y / 693;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'door';
  button.setAttribute('aria-label', 'Türchen ' + day);
  button.dataset.ink = lightInk.has(day) ? 'night' : 'stone';
  if (progress.opened[day]) button.dataset.opened = '';
  button.style.cssText = `left:${100*left}%;top:${100*top}%;--angle:${angle}deg;--cut-size:${size/320*100}cqw;--crop:${100*(left-.0525)/.895}% ${100*(top-.0225)/.955}%`;
  const number = document.createElement('span');
  number.append(engrave(day));
  button.append(number);
  button.onclick = async () => {
    if (busy) return;
    busy = true;
    test.disabled = true;
    testing = test.checked;
    activeDay = day;
    activeDoor = button;
    const available = testing || new Date() >= new Date(2026,11,day);
    {
      button.classList.add('opening');
      await pause(1000);
      scene.style.transformOrigin = `${100*left}% ${100*top}%`;
      scene.style.transform = `translate(${(.5-left)*scene.clientWidth}px,${(.5-top)*scene.clientHeight}px) scale(22)`;
      await pause(2000);
      if (available && !testing) {
        progress.opened[day] = true;
        button.dataset.opened = '';
        save();
      }
    }
    showDay(available);
    chapter.showModal();
    heading.focus({preventScroll:true});
  };
  scene.append(button);
});
