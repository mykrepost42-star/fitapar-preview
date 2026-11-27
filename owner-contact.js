(() => {
  const form = document.querySelector('[data-owner-contact]');
  if (!form) return;
  const { site, task, reply } = form.elements;
  const button = form.querySelector('[type="submit"]');
  const output = form.querySelector('[data-owner-output]');
  const message = output.querySelector('textarea');
  const status = form.querySelector('[data-owner-status]');
  const topic = new URLSearchParams(location.search).get('topic');
  const subjects = { guest: 'баня глазами клиента', booking: 'разбор записи гостей' };
  const subject = Object.hasOwn(subjects, topic) ? subjects[topic] : 'бесплатная экспресс-диагностика';
  const kind = Object.hasOwn(subjects, topic) ? topic : 'express';
  button.disabled = false;
  form.addEventListener('focusin', () => window.fitaparTrack?.('inquiry_start', {kind}), {once:true});
  form.addEventListener('input', () => {
    task.setCustomValidity('');
    site.setCustomValidity('');
    output.hidden = true;
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    task.setCustomValidity(task.value.trim() ? '' : 'Коротко опишите задачу.');
    site.setCustomValidity(/^https?:\/\//i.test(site.value.trim()) ? '' : 'Вставьте ссылку, которая начинается с https:// или http://.');
    if (!form.reportValidity()) return;
    const lines = ['Надежда, хочу обсудить задачу банного комплекса.', '', 'Тема: ' + subject, 'Ссылка: ' + site.value.trim(), 'Задача: ' + task.value.trim()];
    if (reply.value.trim()) lines.push('Для связи: ' + reply.value.trim());
    message.value = lines.join('\n');
    output.hidden = false;
    status.textContent = 'Текст готов. Скопируйте его и отправьте Надежде в Telegram.';
    window.fitaparTrack?.('message_prepared', {kind});
    message.focus({preventScroll:true});
    output.scrollIntoView({block:'nearest'});
  });
  output.querySelector('button').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Текст скопирован. Вставьте его в сообщение в Telegram.';
    } catch {
      message.focus();
      message.select();
      status.textContent = 'Текст выделен. Скопируйте его вручную и отправьте в Telegram.';
    }
  });
})();
