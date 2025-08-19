// register-extra.js (clean, no imports/exports)
document.addEventListener('DOMContentLoaded', () => {
  const $  = (s, r=document) => r.querySelector(s);

  // radios & sections
  const rCust = $('#role-customer');
  const rVend = $('#role-vendor');
  const customerFields = $('#customerFields');
  const vendorFields   = $('#vendorFields');

  function toggleRole() {
    const isVendor = rVend && rVend.checked;
    if (customerFields) customerFields.hidden = !!isVendor;
    if (vendorFields)   vendorFields.hidden   = !isVendor;

    // required fields for active role
    const vendorRequired = [
      'v_firstName','v_lastName','businessName','phone','v_email',
      'v_address','description','category','priceRange','fulfilment',
      'leadTime','v_password','v_password2'
    ];
    const customerRequired = [
      'firstName','lastName','dob','address','email','password','password2'
    ];
    vendorRequired.forEach(name => {
      const el = document.querySelector(`[name="${name}"]`);
      if (el) el.required = isVendor;
    });
    customerRequired.forEach(name => {
      const el = document.querySelector(`[name="${name}"]`);
      if (el) el.required = !isVendor;
    });
  }

  if (rCust) rCust.addEventListener('change', toggleRole);
  if (rVend) rVend.addEventListener('change', toggleRole);
  toggleRole();

  // password match
  function match(p1, p2){
    const a = $(p1), b = $(p2);
    if (!a || !b) return;
    const check = () => b.setCustomValidity(a.value !== b.value ? 'Passwords do not match' : '');
    a.addEventListener('input', check); b.addEventListener('input', check);
  }
  match('#custPassword', '#custPassword2');
  match('#vendPassword', '#vendPassword2');

  // age check ≥ 13
  const dob = $('input[name="dob"]');
  if (dob){
    dob.addEventListener('change', () => {
      const d = new Date(dob.value), now = new Date();
      const min = new Date(now.getFullYear()-13, now.getMonth(), now.getDate());
      dob.setCustomValidity(d > min ? 'You must be at least 13 years old.' : '');
    });
  }

  // photo preview (vendor)
  const inputPhotos = $('#productPhotos');
  const preview = $('#photoPreview');
  if (inputPhotos && preview){
    inputPhotos.addEventListener('change', () => {
      preview.innerHTML = '';
      [...inputPhotos.files].slice(0,5).forEach(file=>{
        const wrap = document.createElement('div'); wrap.className='thumb';
        const img = document.createElement('img'); wrap.appendChild(img);
        preview.appendChild(wrap);
        const reader = new FileReader();
        reader.onload = e => img.src = e.target.result;
        reader.readAsDataURL(file);
      });
      if (inputPhotos.files.length > 5) alert('Showing first 5 images only.');
    });
  }

  // demo submit
  const form = document.getElementById('registerForm');
  form?.addEventListener('submit', (e) => {
    if (!form.checkValidity()) return;
    e.preventDefault();
    window.location.href = (rVend && rVend.checked) ? './vendor.html' : './customer.html';
  });
});


