
document.addEventListener('DOMContentLoaded', () => {
  const API = 'http://localhost:5000';

  function qsGet(name) {
    const p = new URLSearchParams(location.search);
    return p.get(name);
  }

  // retrieve from session, fallback to query string
  const email = sessionStorage.getItem('reset_email') || qsGet('email');
  const resetToken = sessionStorage.getItem('reset_token') || qsGet('token');

  if (!email || !resetToken) { window.location.href = './reset.html'; return; }

  // put back into session to survive refresh
  sessionStorage.setItem('reset_email', email);
  sessionStorage.setItem('reset_token', resetToken);

  const form = document.getElementById('passwordForm');
  const newPass = document.getElementById('newPassword');
  const confirmPass = document.getElementById('confirmPassword');
  const saveBtn = document.getElementById('saveBtn');
  const msg = document.getElementById('passwordMsg');

  // simple live validation
  function checkMatch(){
    confirmPass.setCustomValidity(newPass.value !== confirmPass.value ? 'Passwords do not match' : '');
  }
  newPass.addEventListener('input', checkMatch);
  confirmPass.addEventListener('input', checkMatch);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return;

    msg.textContent = '';
    saveBtn.disabled = true;
    saveBtn.textContent = 'Saving...';

    try {
      const res = await fetch(`${API}/auth/set-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, resetToken, newPassword: newPass.value })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || 'Failed to set password.');

      msg.textContent = 'Password updated! Redirecting to login...';
      sessionStorage.removeItem('reset_email');
      sessionStorage.removeItem('reset_token');
      setTimeout(() => window.location.href = './login.html', 1500);
    } catch (err) {
      console.error(err);
      msg.textContent = err.message || 'Error setting password.';
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = 'Save Password';
    }
  });
});
