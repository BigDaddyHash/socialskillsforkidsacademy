const byId = id => document.getElementById(id);
const menu = byId('menu');
const nav = byId('nav');
menu.hidden = false;
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.onclick = () => toggle(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
if (byId('prompt')) {
const cards = [
  [byId('prompt').textContent, '“Could I draw a river on your map?”'],
  ['A friend is excited about a new pet. How could you keep the conversation going?', '“What does your pet like to do?”'],
  ['Someone takes the marker you’re using. How could you speak up?', '“I’m still using that. I’ll pass it to you when I finish.”'],
  ['You accidentally spill water on a friend’s picture. How could you help?', '“I’m sorry. Can I get a towel or some fresh paper?”'],
  ['Your friend is sitting alone after losing a game. What could you offer?', '“Would you like some company or a little quiet time?”']
];
let index = 0;
const show = byId('show');
const hint = byId('hint');
show.parentElement.hidden = false;
function reveal(visible) {
  hint.hidden = !visible;
  hint.textContent = visible ? cards[index][1] : '';
  show.textContent = visible ? 'Hide idea' : 'Show an idea';
}
show.onclick = () => reveal(hint.hidden);
byId('next').onclick = () => {
  index = (index + 1) % cards.length;
  byId('count').textContent = `Card ${index + 1} of ${cards.length}`;
  byId('prompt').textContent = cards[index][0];
  reveal(false);
};
}
if (byId('print')) {
byId('print').hidden = false;
byId('print').onclick = () => window.print();

}
