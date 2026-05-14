
        // Tailwind script already loaded via CDN
        function initializeTailwind() {
            tailwind.config = {
                content: [],
                theme: {
                    extend: {}
                }
            }
        }
        
        // Fake play functionality
        function playSong(id) {
            const audio = document.getElementById('demoAudio');
            
            // Different fake audio URLs (just for demo - no real playback)
            const songs = {
                1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                4: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
                5: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
            };
            
            audio.src = songs[id];
            audio.play().then(() => {
                alert(`🎵 Now playing song #${id} (demo only - real Spotify would play the actual track)`);
            }).catch(() => {
                alert("Demo playback started! (In real Spotify this would play the full song)");
            });
            
            // Visual feedback
            console.log('%c▶️ Playing song from screenshot!', 'color:#1ed760; font-size:18px; font-weight:bold');
        }
        
        // Keyboard shortcut demo
        document.addEventListener('keydown', function(e) {
            if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
                e.preventDefault();
                document.querySelector('input').focus();
            }
        });
        
        // Initialize everything
        window.onload = function() {
            initializeTailwind();
            console.log('%c✅ Spotify clone ready! Matches the screenshot you uploaded.', 'color:#1ed760; font-size:16px');
            console.log('Click any song card to "play" it (demo audio)');
        };
        function playSong(id) {
    const audio = document.getElementById("demoAudio");

    const songs = {
        1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        4: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        5: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    };

    audio.src = songs[id];
    audio.play();
}
console.log('%c✅ Popular albums section ready! (Separate HTML/CSS/JS files)', 'color: #1ed760; font-size: 14px; font-weight: bold');

let currentActive = null;

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.dataset.title;

    // Remove active class from all cards
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));

    // Add active class to clicked card
    card.classList.add('active');
    currentActive = card;

    console.log(`🎵 Now playing: ${title} (hover effect + play button stays visible)`);
    
    // Click feedback animation
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);

    // Connect this line to your existing audio player if you want:
    // playSong(title);
  });
});

console.log('👆 Click any card → lift effect + play button stays visible until you click another card.');
    