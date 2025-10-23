// Tabs functionality
const tabs = document.querySelectorAll('.links a');
const sections = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();
    const target = tab.getAttribute('data-tab');

    // deactivate all tabs and sections
    tabs.forEach(t => t.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    // activate clicked tab and its section
    tab.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// Keep your kit card animations
document.querySelectorAll('.kit-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.add('flash');
    setTimeout(() => card.classList.remove('flash'), 500);
  });
});
