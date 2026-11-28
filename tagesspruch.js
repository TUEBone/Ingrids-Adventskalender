const dailySayings = [
  {
    "text": "Weihnachten erinnert uns daran, dass selbst in der dunkelsten Jahreszeit ein Licht auf uns wartet."
  },
  {
    "credit": "Theodor Storm",
    "text": "Von drauß’ vom Walde komm ich her;\nIch muss euch sagen, es weihnachtet sehr!\nAllüberall auf den Tannenspitzen\nSah ich goldene Lichtlein sitzen."
  },
  {
    "text": "Es ist besser, eine Kerze anzuzünden, als die Dunkelheit zu verfluchen."
  },
  {
    "text": "Glück bedeutet nicht, alles zu haben, sondern das zu schätzen, was man hat."
  },
  {
    "image": "comic-05.jpg",
    "alt": "Weihnachtsmann und Wolf im Schnee"
  },
  {
    "text": "Früher habe ich meine Stiefel für den Nikolaus geputzt. Heute putze ich sie, damit der Streusalzrand weggeht."
  },
  {
    "text": "Nicht jeder Tag ist wunderbar, doch jeder Tag kann etwas Wunderbares enthalten."
  },
  {
    "text": "Der Kakao dampft.\nIch stelle den Einkaufskorb ab\nund tue eine Viertelstunde lang so,\nals wäre der Dezember lang genug."
  },
  {
    "credit": "Joseph von Eichendorff",
    "text": "Markt und Straßen stehn verlassen,\nStill erleuchtet jedes Haus,\nSinnend geh ich durch die Gassen,\nAlles sieht so festlich aus."
  },
  {
    "text": "Die schönsten Lichter der Weihnachtszeit sind die leuchtenden Augen der Menschen, die wir glücklich machen."
  },
  {
    "credit": "Rainer Maria Rilke",
    "text": "Es treibt der Wind im Winterwalde\ndie Flockenherde wie ein Hirt,\nund manche Tanne ahnt, wie balde\nsie fromm und lichterheilig wird."
  },
  {
    "image": "comic-12.jpg",
    "alt": "Comic am geschmückten Weihnachtsbaum"
  },
  {
    "text": "Die Liebe zu einem Menschen endet nicht dort, wo die gemeinsame Zeit endet."
  },
  {
    "credit": "Anita Menger",
    "text": "Auf der Suche nach dem Chor\nschaut Petrus durch das Himmelstor.\nPlatsch! – Oh je, du glaubst es nicht:\nVoller Schnee ist sein Gesicht!\nDenn die Engel sind hier oben\nkeineswegs nur brav am Proben.\nHeut tobt eine Schneeballschlacht …\nHört ihr wie das Christkind lacht?"
  },
  {
    "text": "Nicht die glücklichen Menschen sind dankbar. Es sind die dankbaren Menschen, die glücklich sind."
  },
  {
    "text": "Im Dezember\nträgt das Rotkehlchen\nden Morgen\nauf seiner Brust.",
    "image": "rotkehlchen.jpg",
    "alt": "Aquarell eines Rotkehlchens mit roter Brust auf einem verschneiten Ast"
  },
  {
    "credit": "Heinrich Heine",
    "text": "O, bittre Winterhärte!\nDie Nasen sind erfroren,\nUnd die Klavierkonzerte\nZerreißen uns die Ohren."
  },
  {
    "credit": "Eduard Ebel",
    "text": "Leise rieselt der Schnee,\nStill und starr liegt der See,\nWeihnachtlich glänzet der Wald:\nFreue dich, Christkind kommt bald."
  },
  {
    "text": "Möge dein Leben voller kleiner Wunder sein, die du bemerkst, großer Träume, die du niemals aufgibst, und Menschen, die dich auf deinem Weg begleiten."
  },
  {
    "image": "comic-20.jpg",
    "alt": "Weihnachtscomic mit der Schnecke"
  },
  {
    "credit": "Johann Wolfgang von Goethe",
    "text": "Bäume leuchtend, Bäume blendend,\nÜberall das Süße spendend,\nIn dem Glanze sich bewegend,\nAlt und junges Herz erregend."
  },
  {
    "text": "Ein Stern am Himmel, hell und klar,\nbegleite dich durchs nächste Jahr.\nEr schenke Hoffnung, Kraft und Mut,\nund manchmal wird dann alles gut."
  },
  {
    "text": "Ein bisschen Frieden, etwas Glück,\nEin lieber Blick aufs Jahr zurück.\nEin neuer Traum, ein neuer Mut,\nUnd Zuversicht: Es wird schon gut."
  },
  {
    "text": "Am Abend leuchtet Haus für Haus.\nDie Sterne sehen näher aus.\nUnd irgendwo fällt leis und sacht\nein letzter Wunsch in diese Nacht."
  }
];

function showDailySaying(day) {
  const section = document.getElementById('daily-saying');
  const entry = dailySayings[day - 1];
  section.hidden = !entry;
  while (section.children.length > 1) section.lastElementChild.remove();
  if (!entry) return;
  if (entry.text) {
    const text = document.createElement('p');
    text.textContent = entry.text;
    section.append(text);
  }
  if (entry.credit) {
    const credit = document.createElement('cite');
    credit.textContent = entry.credit;
    section.append(credit);
  }
  if (entry.image) {
    const illustration = document.createElement('img');
    illustration.src = './tagesspruch-bilder/' + entry.image;
    illustration.alt = entry.alt;
    section.append(illustration);
  }
}
