function updateClock() {
    const now = new Date();
    
    // Format time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getHours()).padStart(2, '0'); // Error here? No, user requested time.
    // Wait, let's do it correctly
    const hoursVal = String(now.getHours()).padStart(2, '0');
    const minutesVal = String(now.getMinutes()).padStart(2, '0');
    const secondsVal = String(now.getSeconds()).padStart(2, '0');
    
    const timeString = `${hoursVal}:${minutesVal}:${secondsVal}`;
    document.getElementById('clock').textContent = timeString;
    
    // Format date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);
    document.getElementById('date').textContent = dateString;
}

// Update clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);
