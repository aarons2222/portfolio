const sources = new Set([
  'facebook', 'x', 'instagram', 'threads', 'tiktok', 'youtube', 'reddit',
  'producthunt', 'press', 'bluesky', 'pinterest', 'alternativeto', 'getindieapps',
  'portfolio', 'indieapps', 'findupapp', 'indieappcatalog', 'valeri', 'friend'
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
// Share the public URL only. Keep private query strings and the original referrer out.
const referral = new URL(document.querySelector('link[rel="canonical"]').href);
referral.searchParams.set('src', 'friend');
const shareBox = document.querySelector('.pass-along');
const shareButton = shareBox.querySelector('button');
const statusText = shareBox.querySelector('[role="status"]');
const manualLink = shareBox.querySelector('input');
const invite = {
  title: 'YourPod for iPhone Duo',
  text: 'Unfold your iPhone Duo to see nine album covers. Which would you play first?',
  url: referral.href
};
const hasShare = typeof navigator.share === 'function' &&
  (!navigator.canShare || navigator.canShare(invite));
if (!hasShare) shareButton.querySelector('span').textContent = 'Copy YourPod link';
shareBox.hidden = false;
shareButton.addEventListener('click', async () => {
  statusText.textContent = '';
  manualLink.hidden = true;
  if (hasShare) {
    try {
      await navigator.share(invite);
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  } else if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(invite.url);
      statusText.textContent = 'Link copied';
      return;
    } catch {
      // Some browsers prohibit clipboard writes. Offer manual selection instead.
    }
  }
  statusText.textContent = 'Select and copy this link';
  manualLink.value = invite.url;
  manualLink.hidden = false;
  manualLink.focus();
  manualLink.select();
});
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

// Let a support link open its answer, including when changing fragments on this page.
function openLinkedAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer && answer.matches('details')) answer.open = true;
}
window.addEventListener('hashchange', openLinkedAnswer);
openLinkedAnswer();
