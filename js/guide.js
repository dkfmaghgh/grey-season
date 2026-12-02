// Filter the activity cards without changing the other page.
const activityFilters = document.querySelector('.guide-filters');

if (activityFilters) {
    const buttons = activityFilters.querySelectorAll('button[data-filter]');
    const cards = document.querySelectorAll('#activity-grid [data-category]');
    const status = document.querySelector('#activity-status');

    // All cards remain visible if JavaScript is unavailable.
    activityFilters.hidden = false;

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const selected = button.dataset.filter;
            let visibleCount = 0;

            buttons.forEach((item) => {
                item.setAttribute('aria-pressed', String(item === button));
            });

            cards.forEach((card) => {
                const matches = selected === 'all' || card.dataset.category === selected;
                card.hidden = !matches;
                if (matches) visibleCount++;
            });

            status.textContent = `${visibleCount} activities shown.`;
        });
    });
}
