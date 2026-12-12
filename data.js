// Etkin dersin içeriği. Ders değişince bu değerler yeniden atanır;
// içe aktaran modüller (store.js) ES modül bağları sayesinde yeni değeri görür.
import { courses } from './courses.js';

export let course, units, allCards, cardById;

export function setCourse(id) {
  course = courses.find(c => c.id === id) || courses[0];
  units = course.units;
  // Her kart kendi ünite numarasını taşır; böylece ünite listesi ile genel liste aynı nesneleri paylaşır.
  units.forEach(u => u.cards.forEach(c => { c.unit = u.n; }));
  allCards = units.flatMap(u => u.cards);
  cardById = Object.fromEntries(allCards.map(c => [c.id, c]));
  return course;
}

export { courses };
