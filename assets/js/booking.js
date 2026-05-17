/* ================================================================
   BOOKING PAGE — booking.js
================================================================ */

/* ---- Set min dates ---- */
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkin').min  = today;
document.getElementById('checkout').min = today;

/* ---- State ---- */
let selectedRoom  = null;
let selectedPrice = 0;

/* ---- Room selection ---- */
function selectRoom(el) {
  document.querySelectorAll('.room-option').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  selectedRoom  = el.dataset.room;
  selectedPrice = parseInt(el.dataset.price);
  updateSummary();
  showToast('Room selected: ' + selectedRoom);
}

/* ---- Night calculation ---- */
function calcNights() {
  const ci = document.getElementById('checkin').value;
  const co = document.getElementById('checkout').value;
  if (!ci || !co) return 0;
  const diff = (new Date(co) - new Date(ci)) / (1000 * 60 * 60 * 24);
  return diff > 0 ? diff : 0;
}

/* ---- Format Naira ---- */
function formatNaira(n) {
  return '₦' + n.toLocaleString('en-NG');
}

/* ---- Update summary sidebar ---- */
function updateSummary() {
  const nights = calcNights();
  const ci     = document.getElementById('checkin').value;
  const co     = document.getElementById('checkout').value;
  const guests = document.getElementById('guests').value;
  const badge  = document.getElementById('nights-badge');
  const body   = document.getElementById('summary-body');

  if (nights > 0) {
    badge.textContent = nights + (nights === 1 ? ' night selected' : ' nights selected');
    badge.classList.add('visible');
  } else {
    badge.classList.remove('visible');
  }

  if (!selectedRoom && nights === 0) {
    body.innerHTML = `<div class="summary-empty">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1A3666" stroke-width="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
      Select dates and a room to see your summary here.
    </div>`;
    return;
  }

  const total = selectedPrice * (nights || 1);
  const formatDate = (d) => {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  body.innerHTML = `
    <div class="summary-row">
      <span class="s-label">Room</span>
      <span class="s-value">${selectedRoom || '—'}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Check-In</span>
      <span class="s-value">${formatDate(ci)}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Check-Out</span>
      <span class="s-value">${formatDate(co)}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Nights</span>
      <span class="s-value">${nights || '—'}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Guests</span>
      <span class="s-value">${guests}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Rate/Night</span>
      <span class="s-value">${selectedRoom ? formatNaira(selectedPrice) : '—'}</span>
    </div>
    <hr class="summary-divider">
    <div class="summary-total">
      <span class="total-label">Estimated Total</span>
      <span class="total-amount">${selectedRoom && nights > 0 ? formatNaira(total) : '—'}</span>
    </div>
  `;
}

/* ---- Date listeners ---- */
document.getElementById('checkin').addEventListener('change', function () {
  const nextDay = new Date(this.value);
  nextDay.setDate(nextDay.getDate() + 1);
  document.getElementById('checkout').min = nextDay.toISOString().split('T')[0];
  if (document.getElementById('checkout').value <= this.value) {
    document.getElementById('checkout').value = nextDay.toISOString().split('T')[0];
  }
  updateSummary();
});

document.getElementById('checkout').addEventListener('change', updateSummary);
document.getElementById('guests').addEventListener('change', updateSummary);

/* ---- WhatsApp submission ---- */
function submitWhatsApp(e) {
  e.preventDefault();
  const fname    = document.getElementById('fname').value.trim();
  const lname    = document.getElementById('lname').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const ci       = document.getElementById('checkin').value;
  const co       = document.getElementById('checkout').value;
  const guests   = document.getElementById('guests').value;
  const requests = document.getElementById('requests').value.trim();
  const nights   = calcNights();

  if (!fname || !lname || !phone) { showToast('⚠️ Please fill in your name and phone number.'); return; }
  if (!ci || !co || nights <= 0)  { showToast('⚠️ Please select valid check-in and check-out dates.'); return; }
  if (!selectedRoom)              { showToast('⚠️ Please select a room first.'); return; }

  const formatDate = (d) => new Date(d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });

  const msg =
`Hello Christine Apartment Hotel 👋

I'd like to make a reservation:

🏨 *Room:* ${selectedRoom}
📅 *Check-In:* ${formatDate(ci)}
📅 *Check-Out:* ${formatDate(co)}
🌙 *Nights:* ${nights}
👥 *Guests:* ${guests}
💰 *Est. Total:* ${formatNaira(selectedPrice * nights)}

👤 *Name:* ${fname} ${lname}
📞 *Phone:* ${phone}
${requests ? `📝 *Requests:* ${requests}` : ''}

Please confirm my booking. Thank you!`;

  const waNumber = '234987654321'; // ← Replace with real number
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ---- Toast ---- */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
