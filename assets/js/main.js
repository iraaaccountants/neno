
function toggleMenu(){
  document.getElementById('mobilePanel').classList.toggle('open');
}
document.addEventListener('submit', function(e){
  if(e.target.classList.contains('lead-form')){
    e.preventDefault();
    alert('Thank you. Your inquiry has been captured. Please connect this form to your CRM/email in production.');
    e.target.reset();
  }
});
