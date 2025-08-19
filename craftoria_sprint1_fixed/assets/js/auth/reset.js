
document.addEventListener('DOMContentLoaded', () => {
  const form    = document.getElementById('resetForm');
  const emailEl = document.getElementById('resetEmail');
  const btn     = document.getElementById('sendBtn');
  const msg     = document.getElementById('resetMsg');

  // Change to 127.0.0.1 if localhost gives issues
  const API = 'http://localhost:5000';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return;

    const email = (emailEl.value || '').trim();
    if (!email) return;

    msg.textContent = '';
    btn.disabled = true;
    btn.textContent = 'Sending...';

    try {
      const res = await fetch(`${API}/auth/request-reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!res.ok) throw new Error('Could not send code. Check server is running.');

      // Keep in sessionStorage and also pass via query string as fallback
      sessionStorage.setItem('reset_email', email);
      window.location.href = `./otp.html?email=${encodeURIComponent(email)}`;
    } catch (err) {
      console.error(err);
      msg.textContent = err.message || 'Network error. Is the backend running on port 5000?';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send OTP';
    }
  });
});
