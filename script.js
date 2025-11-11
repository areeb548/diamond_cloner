document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('diamondForm');
    const popup = document.getElementById('popup');
    const popupMessage = document.getElementById('popup-message');
    const closeBtn = document.getElementById('closeBtn');
    const loader = document.querySelector('.loader');
    const emojiContainer = document.getElementById('emojiContainer');
    
    // Emoji options for animation
    const emojis = ['🎉', '✨', '💎', '🎊', '🔥', '💫', '💛', '💙', '🎁', '💎', '💯'];
    const successEmojis = ['🎉', '✨', '💎', '🎊', '🔥', '💫', '💛', '💙', '🎁', '💎', '💯'];

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const uid = document.getElementById('uid').value.trim();
        const diamondPack = document.getElementById('diamondPack').value;
        
        // Show loading popup
        showPopup('Fetching data...');
        
        // Simulate API call with timeout
        setTimeout(function() {
            // Hide loader and show success message
            loader.style.display = 'none';
            popupMessage.innerHTML = '<span class="success-emoji">💎</span>Diamonds delivered successfully!';
            closeBtn.style.display = 'block';
            
            // Show emoji animation
            startEmojiAnimation();
            
            // Reset form
            form.reset();
        }, 3000);
    });
    
    // Close popup when close button is clicked
    closeBtn.addEventListener('click', function() {
        popup.style.display = 'none';
        // Reset popup state for next use
        resetPopup();
    });
    
    // Close popup when clicking outside the content
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            popup.style.display = 'none';
            resetPopup();
        }
    });
    
    // Function to show popup with message
    function showPopup(message) {
        popupMessage.textContent = message;
        popup.style.display = 'flex';
        loader.style.display = 'block';
        closeBtn.style.display = 'none';
    }
    
    // Function to create emoji animation
    function startEmojiAnimation() {
        emojiContainer.innerHTML = '';
        emojiContainer.style.display = 'block';
        
        // Create multiple emojis
        for (let i = 0; i < 30; i++) {
            createFloatingEmoji();
        }
        
        // Continue animation for a while
        const interval = setInterval(() => {
            if (Math.random() > 0.3) {
                createFloatingEmoji();
            }
        }, 200);
        
        // Stop animation after 3 seconds
        setTimeout(() => {
            clearInterval(interval);
        }, 3000);
    }
    
    function createFloatingEmoji() {
        const emoji = document.createElement('div');
        emoji.className = 'emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random position
        const startX = Math.random() * 100;
        const rotation = Math.random() * 360;
        
        emoji.style.left = `${startX}%`;
        emoji.style.top = '100%';
        emoji.style.animation = `float-up ${2 + Math.random() * 3}s ease-out forwards`;
        emoji.style.transform = `rotate(${rotation}deg)`;
        
        emojiContainer.appendChild(emoji);
        
        // Remove emoji after animation
        setTimeout(() => {
            emoji.remove();
        }, 3000);
    }
    
    // Function to reset popup to initial state
    function resetPopup() {
        popupMessage.innerHTML = 'Fetching data...';
        loader.style.display = 'block';
        closeBtn.style.display = 'none';
        emojiContainer.style.display = 'none';
        emojiContainer.innerHTML = '';
    }
});
