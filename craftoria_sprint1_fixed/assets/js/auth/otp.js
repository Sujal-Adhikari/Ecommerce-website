
document.addEventListener('DOMContentLoaded', () => {
  const API = 'http://localhost:5000';

  function getEmail() {
    const fromSession = sessionStorage.getItem('reset_email');
    if (fromSession) return fromSession;
    const p = new URLSearchParams(location.search);
    return p.get('email');
  }

  const email = getEmail();
  if (!email) { window.location.href = './reset.html'; return; }

  const form      = document.getElementById('otpForm');
  const codeI     = document.getElementById('otpCode');
  const verifyBtn = document.getElementById('verifyBtn');
  const resendBtn = document.getElementById('resendBtn');
  const msg       = document.getElementById('otpMsg');

  // keep email in session for next step
  sessionStorage.setItem('reset_email', email);

  // only allow digits
  codeI.addEventListener('input', () => {
    codeI.value = codeI.value.replace(/\\D/g, '').slice(0, 6);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = (codeI.value || '').trim();
    if (code.length !== 6) { codeI.focus(); return; }

    msg.textContent = '';
    verifyBtn.disabled = true;
    verifyBtn.textContent = 'Verifying...';

    try {
      const res = await fetch(`${API}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || 'Invalid or expired code.');

      // store resetToken and go to set-password with fallbacks too
      sessionStorage.setItem('reset_token', data.resetToken);
      window.location.href = `./set-password.html?email=${encodeURIComponent(email)}&token=${encodeURIComponent(data.resetToken)}`;
    } catch (err) {
      console.error(err);
      msg.textContent = err.message || 'Verification failed.';
    } finally {
      verifyBtn.disabled = false;
      verifyBtn.textContent = 'Verify';
    }
  });

  // resend with cooldown
  let cooldown = 0, timer;
  function startCooldown() {
    cooldown = 30;
    resendBtn.disabled = true;
    resendBtn.textContent = `Resend code (${cooldown}s)`;
    clearInterval(timer);
    timer = setInterval(() => {
      cooldown -= 1;
      resendBtn.textContent = `Resend code (${cooldown}s)`;
      if (cooldown <= 0) {
        clearInterval(timer);
        resendBtn.disabled = false;
        resendBtn.textContent = 'Resend code';
      }
    }, 1000);
  }
  startCooldown();

  resendBtn.addEventListener('click', async () => {
    if (resendBtn.disabled) return;
    msg.textContent = 'Sending a new code...';

    try {
      const res = await fetch(`${API}/auth/request-reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (!res.ok) throw new Error('Could not resend code. Check server.');
      msg.textContent = 'New code sent. Check your email.';
      startCooldown();
    } catch (err) {
      console.error(err);
      msg.textContent = err.message || 'Could not resend code.';
    }
  });
});
