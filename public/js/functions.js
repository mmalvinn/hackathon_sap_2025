document.addEventListener('DOMContentLoaded', () => {
  // VARIABLES
  const input = document.querySelector('#chatForm input[name="input"]');
  const promptButtons = document.querySelectorAll('.prompt-btn');
  const chatroom = document.getElementById('chatroom');
  const chatForm = document.getElementById('chatForm');
  const submitBtn = document.querySelector('.input-row button[type="submit"]');

  //FUNCTIONS
  function loadMessages() {
    fetch('fetch_chat.php')
      .then(response => response.text())
      .then(html => {
        chatroom.innerHTML = html;
        chatroom.scrollTop = chatroom.scrollHeight;
      });
  };

  async function execute_python () {
    try {
        const response = await fetch("/python_data");
        const result = await response.json();

        chatroom.textContent = result.output;
      } catch (err) {
        chatroom.textContent = `Error in displaying message ${err}`;
      }
  }

  //EVENT LISTENERS
  promptButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      input.focus();
    });
  });

  chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    fetch('insert.php', { method: 'POST', body: formData })
      .then(response => response.text())
      .then(() => {
        loadMessages();
        this.reset();
      })
      .then(execute_python);
  });
  
  //FUNCTION CALL OUT
  execute_python();
});
