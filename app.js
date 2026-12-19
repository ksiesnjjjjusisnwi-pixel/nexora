
const content = document.querySelector('#content');

const pages = {
  home: [
    ['Your dashboard', 'Your NEXORA journey starts here. Explore rooms, meet your family and take part in weekly missions.'],
    ['Battle XP', 'Level up by participating in fair, skill-based activities.', '240 XP'],
    ['Creator growth', 'Build a genuine community and keep your reputation positive.', '128 followers']
  ],
  rooms: [
    ['Public Lounge', 'Open community room · 4 mic seats', 'Join room'],
    ['Family Hangout', 'A private space for your family', 'View family'],
    ['PK Arena', 'Friendly 1v1 and team competitions', 'Coming soon']
  ],
  family: [
    ['Night Owls', 'Family level 12 · 28 members', 'Open family'],
    ['Family roles', 'Owner · Co-Leader · Captain · Member', 'View roles'],
    ['Weekly mission', 'Complete team activities to earn Battle XP', 'Start mission']
  ],
  world: [
    ['Virtual districts', 'Explore fictional districts and team challenges.'],
    ['Territory challenge', 'Compete through quizzes and coordination missions. No real-world theft or coin stealing.'],
    ['Weekly event', 'New community challenge coming soon.']
  ],
  dm: [
    ['Message requests', 'You have one sample request from Nova_07.'],
    ['Nova_07', 'Hey! Welcome to NEXORA.', 'Accept request'],
    ['Demo chat', 'This is a local preview. Real private messaging needs a secure backend.']
  ],
  vault: [
    ['Gold Coins', 'Virtual demo balance for gifts and cosmetics only.', '500'],
    ['Gift Gallery', 'Send virtual gifts in rooms (demo preview).'],
    ['VIP style', 'Cosmetic frames and profile themes. No battle advantage.']
  ],
  creator: [
    ['Creator profile', 'Nova Creator · @nova_07', '128 followers'],
    ['Monthly creator challenge', 'Goal: 1,000 genuine new followers in a month. Eligibility also depends on verified conduct, ranking and admin review.'],
    ['Community reputation', 'Respectful · Helpful · Positive', 'Good standing']
  ]
};

function render(page) {
  document.querySelectorAll('.nav button').forEach(button => {
    button.classList.toggle('active', button.dataset.page === page);
  });

  const items = pages[page] || pages.home;

  content.innerHTML = items.map((item, i) => `
    <article class="card">
      <h3>${item[0]}</h3>
      <p>${item[1]}</p>
      ${item[2] ? `<div class="metric">${item[2]}</div>` : ''}
      ${page === 'creator' && i === 0
        ? '<button class="secondary" id="followBtn">Follow</button>' : ''}
      ${page === 'dm' && i === 1
        ? '<button class="secondary" id="acceptBtn">Accept request</button>' : ''}
    </article>
  `).join('');

  const follow = document.querySelector('#followBtn');
  if (follow) {
    follow.onclick = () => {
      follow.textContent = 'Following ✓';
      follow.disabled = true;
    };
  }

  const accept = document.querySelector('#acceptBtn');
  if (accept) {
    accept.onclick = () => {
      accept.textContent = 'Request accepted ✓';
      accept.disabled = true;
    };
  }
}

document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => render(button.dataset.page));
});

render('home');
