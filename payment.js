// Each option opens the corresponding fixed-price checkout hosted by PayPal.
document.querySelectorAll('.consultation-payment-form').forEach((form) => {
  const choice = form.querySelector('select');
  const updateCheckout = () => { form.action = choice.value; };
  choice.addEventListener('change', updateCheckout);
  form.addEventListener('submit', updateCheckout);
  updateCheckout();
  form.hidden = false;
});
