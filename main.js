// Progressive enhancement: navigation and ordering work without JavaScript.
const navigation = document.querySelector('.mobile-nav');
if (navigation) {
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) navigation.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.open) {
      navigation.open = false;
      navigation.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target)) navigation.open = false;
  });
}
