document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name-input');
    const updateBtn = document.getElementById('update-btn');
    const nameDisplay = document.getElementById('name-display');

    function updateName() {
        const name = nameInput.value.trim();
        if (name) {
            // Simple animation for text update
            nameDisplay.style.opacity = '0';
            nameDisplay.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                nameDisplay.textContent = name;
                nameDisplay.style.opacity = '1';
                nameDisplay.style.transform = 'translateY(0)';
            }, 200);
            
            nameInput.value = '';
        }
    }

    updateBtn.addEventListener('click', updateName);
    
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            updateName();
        }
    });

    // Add CSS transition properties dynamically after load
    nameDisplay.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
});
