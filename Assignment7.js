
const statusInput = document.getElementById('statusInput');
const checkButton = document.getElementById('checkButton');
const feedbackDiv = document.getElementById('feedback');

checkButton.addEventListener('click', () => {
  
    const status = statusInput.value.toLowerCase();


    if (status === 'yes') {
        feedbackDiv.textContent = "Great job habibti😊! You've completed the task. Time to move on!";
        feedbackDiv.className = 'completed'; 
    } else if (status === 'no') {
        feedbackDiv.textContent = "That's okay. Keep working hard and stay focused. You can do it!";
        feedbackDiv.className = 'pending'; 
    } else {
        feedbackDiv.textContent = "Invalid input. Please type 'yes' or 'no'.";
        feedbackDiv.className = ''; 
    }
    statusInput.value = ''; 
});