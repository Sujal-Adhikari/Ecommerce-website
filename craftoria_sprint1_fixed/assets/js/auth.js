import {apiBase, json, toast, qs} from './core.js';

// Toggle vendor fields on register
const vendorFields = qs('#vendorFields');
const roleCustomer = qs('#role-customer');
const roleVendor = qs('#role-vendor');
if (roleCustomer && roleVendor && vendorFields){
  const toggle = () => vendorFields.hidden = !roleVendor.checked;
  roleCustomer.addEventListener('change', toggle);
  roleVendor.addEventListener('change', toggle);
  toggle();
}

// Sample login handler (replace with real API)
const loginForm = qs('#loginForm');
if (loginForm){
  loginForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(loginForm).entries());
    // Fake result for demo:
    const res = { ok:true, role: (payload.email || '').includes('vendor') ? 'vendor' : 'customer', token: 'demo' };
    if(res.ok){
      localStorage.setItem('token', res.token);
      location.href = res.role === 'vendor' ? './vendor.html' : './customer.html';
    }else{
      toast(res.message || 'Login failed');
    }
  });
}