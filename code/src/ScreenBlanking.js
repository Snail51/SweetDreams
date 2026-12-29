window.isBlanking = false; // track the blanking state

// set up event listener to toggle black rectangle visibility based on fullscreen status
document.addEventListener("fullscreenchange", () => {
    (document.fullscreenElement !== null) && window.isBlanking ? document.getElementById("blanking").style.visibility = "visible" : document.getElementById("blanking").style.visibility = "hidden";
});

// function to run when the blanking button in pressed in the header
window.blankScreen = function () {
    window.isBlanking = true;

    document.body.requestFullscreen().catch((err) => {
        console.error(`Error enabling fullscreen: ${err.message}`);
    }); // fullscreen (if possible)

    //// NOTE: using AbortController to ensure exactly one event is collected from keydown and click

    exitBlanking = function () {
        abortController.abort();
        if(document.fullscreenElement !== null)
        {
            document.exitFullscreen();
            window.isBlanking = false;
        }
    }

    var abortController = new AbortController();
    setTimeout(() => document.addEventListener('keydown', exitBlanking, { signal: abortController.signal }), 0) ; // create a event listener to hide the black
    setTimeout(() => document.addEventListener('click', exitBlanking, { signal: abortController.signal }), 0); // create a event listener to hide the black
}