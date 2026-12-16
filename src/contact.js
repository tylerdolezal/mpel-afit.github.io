const address = window.MPEL_CONFIG?.contactEmail?.trim();
const contact = document.querySelector('#contact-address');
if (contact && address && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) && !/placeholder|example/i.test(address)) {
  const link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.textContent = address;
  contact.replaceChildren(link);
}
