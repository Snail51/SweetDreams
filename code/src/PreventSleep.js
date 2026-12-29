// before anything, make sure we are in a context the supports wakeLock. if not, hide the button
if (!('wakeLock' in navigator))
{
    document.getElementById("wakeLock").style.fontSize = "0px";
}

// declare state and helper variables
window.wakeLockState = null;
window.wakeLockSentinel = null;

// aquire / release the wakeLock sentinel based on state
window.requestWakeLock = async function () {
    try {
        if ('wakeLock' in navigator)
        {
            if(window.wakeLockState === null || window.wakeLockState === false) // if false or null, become true
            {
                window.wakeLockSentinel = await navigator.wakeLock.request('screen');
                window.wakeLockState = true;
                window.wakeLockColor();
                console.debug('Screen Wake Lock is active');
            }
            else // if true, become false
            {
                window.wakeLockSentinel.release();
                window.wakeLockState = false;
                window.wakeLockColor();
                console.debug('Screen Wake Lock is disabled');
            }
            
        }
    } catch (err) {
        console.error(`${err.name}, ${err.message}`);
    }
}

    

// Re-acquire lock if the user switches tabs and comes back
document.addEventListener('visibilitychange', async () => {
    if (window.wakeLockState == true && document.visibilityState === 'visible') {
        window.wakeLockState = false; // the state is out of sync, update to known state at this point (false)
        await window.requestWakeLock();
    }
});

// adjust the style of the associated elements based on state
window.wakeLockColor = function() {
    switch(window.wakeLockState)
    {
        case null:
            document.getElementById("wakeLock").style.color = "cyan";
            document.getElementById("wakeLock").title = "Stop device from sleeping";
            document.getElementById("wakeLockIcon").classList.replace("fa-lock-keyhole", "fa-lock-keyhole-open");
            break;
        case true:
            document.getElementById("wakeLock").style.color = "red";
            document.getElementById("wakeLock").title = "Currently blocking device sleep";
            document.getElementById("wakeLockIcon").classList.replace("fa-lock-keyhole-open", "fa-lock-keyhole");
            break;
        case false:
            document.getElementById("wakeLock").style.color = "green";
            document.getElementById("wakeLock").title = "Stop device from sleeping";
            document.getElementById("wakeLockIcon").classList.replace("fa-lock-keyhole", "fa-lock-keyhole-open");
            break;
        default:
            console.error("Invalid window.wakeLock state, ", window.wakeLock);
    }
}