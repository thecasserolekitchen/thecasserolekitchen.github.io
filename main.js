// Hide ad slots that stay unfilled after 8 seconds (same behavior as our other site).
setTimeout(function(){document.querySelectorAll('.ad-slot').forEach(function(s){if(!s.querySelector('iframe')){s.style.display='none';}});},8000);
