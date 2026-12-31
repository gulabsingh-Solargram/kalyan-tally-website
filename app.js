{
  const $ = id => document.getElementById(id);

  // Prices with or without 18% GST
  const box = $('gst');
  const show = () => document.querySelectorAll('[data-p]').forEach(c => {
    c.textContent = '₹' + Math.round(+c.dataset.p * (box.checked ? 1.18 : 1)).toLocaleString('en-IN');
  });
  box.addEventListener('change', show);
  show();

  // Enquiry form: checks the fields, then opens WhatsApp with the details filled in
  const form = document.querySelector('.form'), send = $('send');
  const [head, ...labels] = JSON.parse(form.dataset.w);
  const mobile = () => $('mob').value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const bad = { name: () => !$('name').value.trim(), mob: () => !/^[6-9]\d{9}$/.test(mobile()) };
  const mark = (id, on) => { $('e-' + id).hidden = !on; $(id).setAttribute('aria-invalid', on); };
  const link = () => {
    const values = [$('name').value, mobile(), $('city').value, $('need').value, $('msg').value];
    const lines = values.map((v, i) => v.trim() && labels[i] + ': ' + v.trim()).filter(Boolean);
    send.href = 'https://wa.me/' + form.dataset.phone + '?text=' + encodeURIComponent('*' + head + '*\n' + lines.join('\n'));
  };
  form.addEventListener('input', e => { link(); if (bad[e.target.id] && !bad[e.target.id]()) mark(e.target.id, false); });
  form.addEventListener('change', link);
  form.addEventListener('submit', e => { e.preventDefault(); send.click(); });
  send.addEventListener('click', e => {
    link();
    const wrong = Object.keys(bad).filter(id => { const b = bad[id](); mark(id, b); return b; });
    if (wrong.length) { e.preventDefault(); $(wrong[0]).focus(); }
  });
  link();

  // Choosing a service fills it into the form
  document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => { $('need').value = a.dataset.need; link(); }));
}
