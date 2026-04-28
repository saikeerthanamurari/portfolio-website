document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !message) {
    alert('Please fill in all fields!');
    return;
  }

  try {
    const response = await fetch('https://YOUR-BACKEND-URL.onrender.com/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (response.ok) {
      alert('Message sent successfully! I will get back to you soon.');
      document.getElementById('contactForm').reset();
    } else {
      alert('Something went wrong. Please try again.');
    }

  } catch (error) {
    alert('Failed to send message. Please try again later.');
    console.error('Error:', error);
  }
});