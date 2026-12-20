const sources = new Set([
  'facebook', 'x', 'instagram', 'threads', 'tiktok', 'youtube', 'reddit',
  'producthunt', 'press', 'bluesky', 'pinterest', 'alternativeto', 'getindieapps',
  'portfolio', 'indieapps', 'findupapp', 'indieappcatalog', 'valeri'
]);
const source = new URLSearchParams(location.search).get('src');
if (sources.has(source)) {
  document.querySelectorAll('[data-store]').forEach(link => {
    const destination = new URL(link.href);
    destination.searchParams.set('ct', 'yourpod_' + source);
    link.href = destination.href;
  });
}

const descriptions = {
  silver: 'YourPod in Silver, playing Golden Hour by Marlow on iPhone Duo.',
  graphite: 'YourPod in Graphite with Blue Current by Low Tide selected in Cover Flow.',
  menu: 'YourPod in Silver with Music selected on the main menu.'
};
const controls = document.querySelector('.switch');
const shot = document.querySelector('#shot');
controls.hidden = false;
controls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const name = button.dataset.shot;
  shot.src = './media/' + name + '.webp';
  shot.alt = descriptions[name];
  controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', item === button));
});
