var typed = new Typed('#element', {
    strings: [
        'Web Development',
        'Frontend Design',
        'JavaScript',
        'Learning IT'
    ],

    typeSpeed: 70,      // typing speed
    backSpeed: 45,      // backspace speed (important)
    backDelay: 1200,    // wait before deleting
    startDelay: 500,    // wait before first typing

    loop: true,
    smartBackspace: true,

    showCursor: true,
    cursorChar: '|'
});
