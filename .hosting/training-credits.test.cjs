// The Qualifications page credits a teacher under each of the three disciplines.
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const page = fs.readFileSync(path.join(__dirname, '..', 'training.html'), 'utf8');
const list = page.match(/<ul class="teachers">([\s\S]*?)<\/ul>/)[1];
const credits = [...list.matchAll(/<li>\s*([^<]+?)\s*(?:<span class="school">([^<]+)<\/span>\s*)?<\/li>/g)]
  .map(([, discipline, teacher]) => [discipline, teacher]);

assert.deepStrictEqual(credits, [
  ['Psychological Astrology', 'Glenn Perry &mdash; Academy of AstroPsychology'],
  ['Western herbalism, medical astrology, Ayurveda, and spagyric alchemy',
    'Sajah Popham &mdash; School of Evolutionary Herbalism'],
  ['Traditional medical astrology', 'Judith Hill'],
]);
console.log('training-credits: ok');
