const customers = [
  { name: 'Mira Vale', email: 'mira@example.com', amount: 8400, date: 'Dec 18, 2026', reason: 'Card declined', activity: ['Dec 18 — Payment attempt failed', 'Dec 18 — Follow-up recommended'] },
  { name: 'Noah Linden', email: 'noah@example.com', amount: 12500, date: 'Dec 16, 2026', reason: 'Expired card', activity: ['Dec 16 — Payment attempt failed', 'Dec 16 — Follow-up recommended'] },
  { name: 'Avery Moss', email: 'avery@example.com', amount: 4900, date: 'Dec 14, 2026', reason: 'Insufficient funds', activity: ['Dec 14 — Payment attempt failed', 'Dec 14 — Follow-up recommended'] }
];
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value / 100);
let selected = 0;
const followed = new Set();
const list = document.querySelector('#customers');
const detail = document.querySelector('#detail');
document.querySelector('#count').textContent = customers.length;
document.querySelector('#total').textContent = money(customers.reduce((sum, customer) => sum + customer.amount, 0));
function render() {
  list.replaceChildren();
  customers.forEach((customer, index) => {
    const button = document.createElement('button');
    button.className = `customer ${selected === index ? 'selected' : ''}`;
    button.setAttribute('aria-pressed', String(selected === index));
    const name = document.createElement('span'); name.textContent = customer.name;
    const amount = document.createElement('strong'); amount.textContent = money(customer.amount);
    button.append(name, amount); button.addEventListener('click', () => { selected = index; render(); }); list.append(button);
  });
  const c = customers[selected];
  detail.replaceChildren();
  const title = document.createElement('h2'); title.textContent = c.name;
  const email = document.createElement('p'); email.textContent = c.email;
  const facts = document.createElement('p'); facts.textContent = `${money(c.amount)} · ${c.reason} · ${c.date}`;
  const heading = document.createElement('h3'); heading.textContent = 'Activity';
  const activity = document.createElement('ul');
  [...c.activity, ...(followed.has(selected) ? ['Just now — Follow-up simulated locally'] : [])].forEach(entry => { const item = document.createElement('li'); item.textContent = entry; activity.append(item); });
  const action = document.createElement('button'); action.className = 'action'; action.textContent = followed.has(selected) ? 'Follow-up simulated' : 'Simulate follow-up'; action.disabled = followed.has(selected);
  action.addEventListener('click', () => { followed.add(selected); document.querySelector('#sent').textContent = followed.size; render(); });
  const note = document.createElement('p'); note.className = 'note'; note.textContent = 'Simulation only: no email is sent. Changes reset when you reload.';
  detail.append(title, email, facts, heading, activity, action, note);
}
render();
