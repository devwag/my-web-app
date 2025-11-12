// Handle visitor form submission
document.getElementById('visitorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    const messageDiv = document.getElementById('message');
    
    if (!name) {
        showMessage('Please enter your name!', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/visit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name: name })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            showMessage(data.message + ` (Total: ${data.total_visitors})`, 'success');
            nameInput.value = '';
            
            // Reload the page after 1 second to show updated count
            setTimeout(() => {
                location.reload();
            }, 1000);
        }
    } catch (error) {
        showMessage('Error signing in. Please try again.', 'error');
        console.error('Error:', error);
    }
});

// Load visitors list
document.getElementById('loadVisitors').addEventListener('click', async () => {
    const visitorsList = document.getElementById('visitorsList');
    
    try {
        const response = await fetch('/api/visitors');
        const data = await response.json();
        
        visitorsList.innerHTML = '';
        
        if (data.visitors.length === 0) {
            visitorsList.innerHTML = '<li>No visitors yet. Be the first!</li>';
        } else {
            data.visitors.forEach((visitor, index) => {
                const li = document.createElement('li');
                li.textContent = `${index + 1}. ${visitor}`;
                visitorsList.appendChild(li);
            });
        }
    } catch (error) {
        console.error('Error loading visitors:', error);
        visitorsList.innerHTML = '<li>Error loading visitors.</li>';
    }
});

// Helper function to show messages
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = type;
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}
