import { chapters } from './geschichte.js';

const coordinates = [
  [405,1395],[131,303],[666,511],[57,1389],[545,1554],[140,471],
  [753,1318],[395,666],[65,974],[489,1383],[770,470],[190,1534],
  [333,1445],[806,730],[278,1491],[657,1386],[62,811],[711,1510],
  [574,1633],[313,1365],[317,1732],[565,1691],[705,1668],[459,1777],
];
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
  heading.textContent = available ? 'Türchen ' + activeDay : 'Dieses Türchen schläft noch';
  back.textContent = '← Zum Kalender';
  story.hidden = true;
  story.replaceChildren();
  dayContent.hidden = false;
  storyButton.hidden = !available;
  storyButton.querySelector('small').textContent = available ? chapters[activeDay - 1].title : '';
  locked.hidden = available;
  locked.textContent = available ? '' : 'Es öffnet sich am ' + date.textContent + ' 2026.';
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

coordinates.forEach(([x,y],index) => {
  const day = index + 1;
  const left = x / 852;
  const top = y / 1846;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'door';
  button.setAttribute('aria-label', 'Türchen ' + day);
  button.dataset.ink = lightInk.has(day) ? 'night' : 'stone';
  if (progress.opened[day]) button.dataset.opened = '';
  button.style.cssText = `left:${100*left}%;top:${100*top}%;--angle:${(day%5-2)*4}deg;--crop:${100*(left-.0525)/.895}% ${100*(top-.0225)/.955}%`;
  const number = document.createElement('span');
  number.textContent = day;
  button.append(number);
  button.onclick = async () => {
    if (busy) return;
    busy = true;
    test.disabled = true;
    testing = test.checked;
    activeDay = day;
    activeDoor = button;
    const available = testing || new Date() >= new Date(2026,11,day);
    if (available) {
      button.classList.add('opening');
      await pause(1000);
      scene.style.transformOrigin = `${100*left}% ${100*top}%`;
      scene.style.transform = `translate(${(.5-left)*scene.clientWidth}px,${(.5-top)*scene.clientHeight}px) scale(22)`;
      await pause(2000);
      if (!testing) {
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
