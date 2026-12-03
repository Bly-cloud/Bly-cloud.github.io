/* يسجّل العمل دون إنترنت لجميع الأدوات */
if('serviceWorker'in navigator){navigator.serviceWorker.register(new URL('sw.js',document.currentScript?document.currentScript.src:location.href)).catch(function(){});}
