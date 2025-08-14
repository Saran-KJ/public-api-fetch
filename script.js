document.addEventListener('DOMContentLoaded', () => {
    const usersContainer = document.getElementById('users-container');
    const reloadBtn = document.getElementById('reload-btn');
    const errorMessage = document.getElementById('error-message');
    const loadingIndicator = document.getElementById('loading');
    
    // Function to shuffle array (Fisher-Yates algorithm)
    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    };
    
    // Function to fetch user data
    const fetchUsers = () => {
        // Show loading indicator
        usersContainer.innerHTML = '';
        errorMessage.classList.add('hidden');
        loadingIndicator.classList.remove('hidden');
        
        // Fetch data from API
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                // Check if response is ok
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then(users => {
                // Hide loading indicator
                loadingIndicator.classList.add('hidden');
                
                // Shuffle the users array to show different order
                const shuffledUsers = shuffleArray(users);
                
                // Loop through users and display them
                shuffledUsers.forEach(user => {
                    const userCard = document.createElement('div');
                    userCard.className = 'user-card';
                    
                    const userName = document.createElement('div');
                    userName.className = 'user-name';
                    userName.textContent = user.name;
                    
                    const userEmail = document.createElement('div');
                    userEmail.className = 'user-email';
                    userEmail.textContent = user.email;
                    
                    const userAddress = document.createElement('div');
                    userAddress.className = 'user-address';
                    userAddress.textContent = `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`;
                    
                    userCard.appendChild(userName);
                    userCard.appendChild(userEmail);
                    userCard.appendChild(userAddress);
                    
                    usersContainer.appendChild(userCard);
                });
            })
            .catch(error => {
                // Hide loading indicator and show error message
                loadingIndicator.classList.add('hidden');
                errorMessage.classList.remove('hidden');
                errorMessage.textContent = `Error fetching data: ${error.message}`;
                console.error('Error fetching user data:', error);
            });
    };
    
    // Initial fetch when page loads
    fetchUsers();
    
    // Add event listener to reload button
    reloadBtn.addEventListener('click', fetchUsers);
});