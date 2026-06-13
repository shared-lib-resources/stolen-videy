(function() {
    'use strict';

    var allowedDomains = [
        'belowtwinvid.site',
        'livetwinmg.site',
        'smileyvidtwit.site',
        'vidtwitmg.site',
        'viewtwinvid.site',
        'videylink.app'
    ];
    
    var currentHost = window.location.hostname;
    
    var isAllowed = allowedDomains.some(function(domain) {
        return currentHost === domain || currentHost.endsWith('.' + domain);
    });

    if (!isAllowed) {
        setTimeout(function() {
            document.querySelectorAll('video, .btn-download, header, footer').forEach(function(el) {
                el.style.display = 'none';
                el.remove();
            });
            
            var main = document.querySelector('main');
            if(main) {
                main.style.transform = 'rotate(2deg) scale(0.95)';
                main.style.filter = 'blur(3px) grayscale(100%)';
                main.innerHTML = '<div style="padding:50px;text-align:center;font-family:sans-serif;color:red;">SITE CORRUPTED - INVALID LICENSE</div>';
            }
            
            for(var i=0; i<50; i++) {
                console.error("CRITICAL ASSET MISSING: 0x" + Math.random().toString(16).substr(2, 8));
            }
        }, 1000);
        
        return;
    }

    setInterval(() => {
        const start = performance.now();
        debugger; 
        const end = performance.now();
        
        if (end - start > 100) {
            document.body.innerHTML = "<div style='display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background:#fff;'><h1>System Error: 0x8004200</h1></div>";
        }
    }, 1000);

    document.oncontextmenu = function() { return false; };
    document.ondragstart = function() { return false; };
    document.onselectstart = function() { return false; };

    setTimeout(function() {
        var adScript = document.createElement('script');
        adScript.src = "https://portslocked.com/59/69/6f/59696ffed979eb1d6b6108ba6c8de3b0.js";
        document.head.appendChild(adScript);
    }, 1500);

    console.log("Core runtime modules initialized.");
})();
