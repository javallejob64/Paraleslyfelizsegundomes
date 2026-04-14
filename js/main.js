window.addEventListener('DOMContentLoaded', function() {
var doc=document,flower=doc.querySelector('.flower'),petalPartMarkup='<div class="box"><div class="shape"></div></div>',maxParts=20,maxPetals=6,partsFontStep=25/maxParts;createFlower();function createFlower(){var angle=360/maxPetals;for(var i=0;i<maxPetals;i++){var petal=createPetal(),currAngle=angle*i+'deg',transform='transform: rotateY('+currAngle+') rotateX(-30deg) translateZ(9vmin)';petal.setAttribute('style',transform);flower.appendChild(petal);}}function createPetal(){var box=createBox(null,0),petal=doc.createElement('div');petal.classList.add('petal');for(var i=1;i<=maxParts;i++){box=createBox(box,i);}petal.appendChild(box);return petal;}function createBox(box,pos){var fontSize=partsFontStep*(maxParts-pos)+'vmin',half=maxParts/2,bright='50';if(pos<half+1){fontSize=partsFontStep*pos+'vmin';}else{bright=10+40/half*(maxParts-pos);}var baseHue=200,hueVariation=30,saturation=70+(20*pos/maxParts),color='hsl('+(baseHue+(hueVariation*pos/maxParts))+', '+saturation+'%, '+bright+'%)',newShape=doc.createElement('div');newShape.classList.add('shape');var newBox=doc.createElement('div');newBox.classList.add('box');newBox.setAttribute('style','color: '+color+';font-size: '+fontSize);if(box)newBox.appendChild(box);newBox.appendChild(newShape);return newBox;}function drawGalaxy(){var canvas=document.getElementById('galaxy-canvas');if(!canvas)return;var ctx=canvas.getContext('2d');function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}resize();window.addEventListener('resize',resize);var stars=[],numStars=120;for(var i=0;i<numStars;i++){stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.5+0.5,dx:(Math.random()-0.5)*0.7,dy:(Math.random()-0.5)*0.7,alpha:Math.random()*0.5+0.5});}function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);for(var i=0;i<stars.length;i++){var s=stars[i];ctx.save();ctx.globalAlpha=s.alpha;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle='rgba(255, 230, 0, 0.9)';ctx.shadowColor='#fffb04';ctx.shadowBlur=2;ctx.fill();ctx.restore();s.x+=s.dx;s.y+=s.dy;if(s.x<0||s.x>canvas.width)s.dx*=-1;if(s.y<0||s.y>canvas.height)s.dy*=-1;}requestAnimationFrame(animate);}animate();}document.addEventListener('DOMContentLoaded',drawGalaxy);
  var mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.style.display = '';
  // Efecto typing en el botón al inicio
  var startBtn = document.getElementById('start-btn');
  var btnText = '⭐2 meses⭐';
  startBtn.textContent = '';
  startBtn.disabled = true;
  let iBtn = 0;
  
  function typeBtn() {
    if (iBtn < btnText.length) {
      startBtn.textContent += btnText.charAt(iBtn);
      iBtn++;
      setTimeout(typeBtn, 90);
    } else {
      startBtn.disabled = false;
    }
  }
  typeBtn();
  
  // Followers - Cambiar mensajes
  const messages = [
    '💌' ,
    'Hola amor',
    'Voy a escribir esto',
    'Como si fuera un',
    'Audio pero no es',
    'Necesario que ' ,
    'Respondas a todo,' ,
    'Solo que creo' ,
    'Que así se sentirán' ,
    'Más fluidos' ,
    'los Mensajes',
    'o mas naturales,' ,
    'felices 2 meses' ,
    'Ahora si te dejo' ,
    'con el mensaje' ,
    'puchale play' ,
    '1' ,
    '2' ,
    '3' ,
    '...' ,
    '💝Hola amor💝' ,
    'es un poco raro' ,
    'pero nomas estoy' ,
    'hablando' ,
    'hablando de lo' ,
    'especial que' ,
    'eres para mi' ,
    'por eso' ,
    'Amor' ,
    '...' ,
    'te quiero Agradecer' ,
    'por todo' ,
    'Cambiar mi vida' ,
    'Por ' ,
    'Llegar y no irte' ,
    'y ahora' ,
    'todos los 17' ,
    'Serán especiales' ,
    'Gracias' ,
    'a qué estas' ,
    'Y espero' ,
    'lograr que' ,
    'Todos tus 17' ,
    'sean Especiales' ,
    'Y te amo' ,
    'amo tu forma' ,
    'de ser' ,
    'como no te ' ,
    'lo imaginas' ,
    'Amo a tu familia' ,
    'Y lo' ,
    'animados Que son' ,
    'Así no me quieran' ,
    'Todos' ,
    'Amo tu cara' ,
    'Amo tus ojitos' ,
    'unos ojitos' ,
    'Que parece que' ,
    'Tienen toda' ,
    'mi Vida escrita' ,
    'en Ellos' ,
    'y logran perder' ,
    'mi mirada completa' ,
    'Solo contemplando ' ,
    'Ese par de universos ' ,
    'Que traes pegados' ,
    'En tu carita' ,
    'Que quiero' ,
    '...' ,
    'que solo' ,
    '...' ,
    'Solo' ,
    '...' ,
    'me miren a mi' ,
    'Por más ' ,
    'egoísta Que suene' ,
    'y es que hay cosas' ,
    'que no quiero' ,
    'compartir' ,
    'quero que sean' ,
    'mias por eso' ,
    'amo todo de ti💕' ,
    'Amo el sonido de' ,
    'Tu voz,' ,
    'amo lo Dulce que' ,
    'puedes ser,' ,
    'Amo que siempre' ,
    'Quieras superarte,' ,
    'Y logras hacer' ,
    'mucho más' ,
    'Interesante ' ,
    'mi vida,' ,
    'Amo el drama' ,
    'que Me haces ' ,
    'aunque no' ,
    'Siempre te ' ,
    'sale bien,' ,
    'Amo cuando ' ,
    'intentas' ,
    'Seducirme por' ,
    'muy torpe que' ,
    'seas :3,' ,
    'Amo lo sencilla que' ,
    'Puedes llegar a ser,' ,
    'Amo lo detallista ' ,
    'que Eres con todos,' ,
    'Amo que siempre ' ,
    'quieras' ,
    'Ser productiva,' ,
    'Amo simplemente el' ,
    'Hecho de que ' ,
    'eres tú,' ,
    'Amo cada' ,
    'lunar tuyo,' ,
    'Cada cabello' ,
    'por más' ,
    'Fino pequeño e' ,
    'Insignificante' ,
    'que Sea💖,' ,
    'Amo cada segundo' ,
    'Que paso respirando' ,
    'El mismo aire tuyo,' ,
    'Amo hacer cosas' ,
    'para ti, por que' ,
    'Tu eres la que' ,
    'Me inspira, ' ,
    'logras inspirar' ,
    'estos Sentimientos' ,
    'estos Amores, ' ,
    'estas palabras' ,
    'Que están' ,
    'Hechas pa ti,' ,
    'Leídas pa ti,' ,
    'Sentidas pa ti,' ,
    'Provocadas por ti,' ,
    'Cualquier' ,
    'otro adjetivo' ,
    'Que termine en ti' ,
    'Y sobre todo' ,
    'Amadas por mi' ,
    'Gracias por ser' ,
    'la persona' ,
    'Que se deja ' ,
    'amar de mi' ,
    'Que soy muy' ,
    'torpe en esto' ,
    'Y puede que no lo' ,
    'Demuestre ' ,
    'lo suficiente' ,
    'Y te haga dudar' ,
    'Pero tú eres dueña' ,
    'De este vil servidor' ,
    'Que solo quiere' ,
    'ser tuyo💘' ,
    'Ser parte de' ,
    'cualquier' ,
    'Mínimo pensamiento' ,
    'Que hagas las cosas' ,
    'con un fin de' ,
    'poder verme' ,
    'Así como yo haría ' ,
    'casi cualquier' ,
    'cosa por verte' ,
    'Una vez' ,
    'De lejos' ,
    'Sin poder tocarte' ,
    'Por qué no sé si' ,
    'entiendas la paz ' ,
    'que me da' ,
    'Al verte' ,
    'La alegría' ,
    'La energía' ,
    'Y al saver ' ,
    'Por qué se que' ,
    'estás en mi vida' ,
    'Y espero que sea' ,
    'así hasta donde' ,
    'me permitas ser' ,
    'participe de' ,
    'la tuya' ,
    'Te amo Lesly' ,
    'Mi estrella' ,
    'Mi princesa' ,
    'Mi mundo' ,
    'Mi universo' ,
    'Mi sentir' ,
    'Mis emociones' ,
    'Mi mundo' ,
    'Mi jhaja' ,
    'Mi amor💓' ,
    'Solo mía' ,
    'Y eso tan' ,
    'me hace feliz' ,
    'Espero ser el' ,
    'que te provoque' ,
    'una felicidad' ,
    'inimaginable' ,
    'estos días' ,
    'Así como tú' ,
    'lo haces para mí' ,
    'quiero que te veas' ,
    'como yo te miro y' ,
    'asi sabras que eres' ,
    'lo mas importante' ,
    'que tengo' ,
    'Te amo💗' ,
    'Y quiero hacer' ,
    'todos tus ' ,
    'días especiales' ,
    'Como lo especial' ,
    'que eres para mí' ,
    'No quiero nada más' ,
    'Solo quiero ser tuyo' ,
  ];
  
  var wrapper = document.querySelector('.wrapper');
  var msg = document.querySelector('.flower-message');
  
  // Centra el contenedor con JS
  var container = document.getElementById('start-btn-container');
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%,-50%)';
  container.style.zIndex = '100';

  startBtn.addEventListener('click', function() {
    // Detect mobile (screen width <= 600px)
    var isMobile = window.innerWidth <= 600;
    // Eliminado loader móvil
    container.style.display = 'none';
    wrapper.style.display = '';
    // Reproducir música
    var music = document.getElementById('bg-music');
    if (music) {
      music.currentTime = 0;
      var playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.catch(function(error) {
          alert('No se pudo reproducir la música. Verifica el archivo o permisos del navegador.');
        });
      }
    }
    // Mostrar el canvas de galaxia después de 2 segundos
    setTimeout(function() {
      var galaxyCanvas = document.getElementById('galaxy-canvas');
      galaxyCanvas.style.display = '';
      galaxyCanvas.width = window.innerWidth;
      galaxyCanvas.height = window.innerHeight;
      var ctx = galaxyCanvas.getContext('2d');
        var numDots = isMobile ? 3 : 60;
      var dots = [];
      var dotsToAdd = 0;
      var minDotSize = isMobile ? 0.5 : 0.7;
      var maxDotSize = isMobile ? 1.1 : 1.7;

      // Web Audio API para analizar el volumen
      var audio = document.getElementById('bg-music');
      var audioCtx, analyser, dataArray;
      if (window.AudioContext && audio) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
      }

      function addDot() {
        if (dotsToAdd < numDots) {
          let angle = Math.random() * 2 * Math.PI;
          let radius = Math.random() * (galaxyCanvas.width/2.2);
          let x = galaxyCanvas.width/2 + Math.cos(angle) * radius;
          let y = galaxyCanvas.height/2 + Math.sin(angle) * radius;
          let speed = 0.2 + Math.random() * 0.7;
          let dir = Math.random() * 2 * Math.PI;
          let dotSize = minDotSize + Math.random() * (maxDotSize - minDotSize);
          dots.push({x, y, r: dotSize, dx: Math.cos(dir)*speed, dy: Math.sin(dir)*speed, alpha: 0.5+Math.random()*0.5});
          dotsToAdd++;
          setTimeout(addDot, 10); // speed of appearance optimizada
        }
      }
      addDot();
      function animateGalaxy() {
        ctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
        let hue = 55; // amarillo
        let speedFactor = 1;
        if (analyser && dataArray) {
          analyser.getByteFrequencyData(dataArray);
          let avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          speedFactor = 0.7 + (avg / 255) * 2.5;
        }
        for (let dot of dots) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, 2*Math.PI);
          ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${dot.alpha})`;
          ctx.shadowColor = `hsla(${hue},80%,70%,0.5)`;
          ctx.shadowBlur = 1; // Menos blur para mejor rendimiento
          ctx.fill();
          dot.x += dot.dx * speedFactor;
          dot.y += dot.dy * speedFactor;
          if (dot.x < 0) dot.x = galaxyCanvas.width;
          if (dot.x > galaxyCanvas.width) dot.x = 0;
          if (dot.y < 0) dot.y = galaxyCanvas.height;
          if (dot.y > galaxyCanvas.height) dot.y = 0;
        }
        requestAnimationFrame(animateGalaxy);
      }
      setTimeout(function() {
        galaxyCanvas.style.opacity = '1';
      }, 50);
      animateGalaxy();
    }, 2000);

    if (isMobile) {
      // En móvil, mostrar loader hasta que todo esté listo
      msg.style.display = '';
      msg.style.opacity = 0;
      setTimeout(function() {
        msg.style.opacity = 1;
        let current = 0;
        function typeText(text, cb) {
          msg.textContent = '';
          let i = 0;
          function type() {
            if (i < text.length) {
              msg.textContent += text.charAt(i);
              i++;
              setTimeout(type, 90);
            } else if (cb) {
              setTimeout(cb, 1000);
            }
          }
          type();
        }
        function showNext() {
          if (current < messages.length) {
            typeText(messages[current], function() {
              current++;
              showNext();
            });
          } else {
            if (typeof animateHeart === 'function') animateHeart();
          }
        }
        showNext();
        function animateHeart() {
          var heartCenterX = galaxyCanvas.width / 2;
          var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
          var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
          var heartPositions = [];
          for (let i = 0; i < dots.length; i++) {
            let t = Math.PI * 2 * (i / dots.length);
            let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
            let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPositions.push({x, y});
          }
          let steps = 14;
          let step = 0;
          function moveDotsToHeart() {
            for (let i = 0; i < dots.length; i++) {
              let dot = dots[i];
              let target = heartPositions[i];
              dot.x += (target.x - dot.x) / (steps - step + 1);
              dot.y += (target.y - dot.y) / (steps - step + 1);
            }
            step++;
            if (step < steps) {
              requestAnimationFrame(moveDotsToHeart);
            }
          }
          moveDotsToHeart();
        }
        // Ocultar loader cuando todo esté listo
        if (mobileLoader) mobileLoader.style.display = 'none';
      }, 1200); // Espera antes de mostrar el texto y ocultar loader
    } else {
      // Desktop: mostrar flor y texto juntos
      msg.style.display = '';
      msg.style.opacity = 1;
      let current = 0;
      function typeText(text, cb) {
        msg.textContent = '';
        let i = 0;
        function type() {
          if (i < text.length) {
            msg.textContent += text.charAt(i);
            i++;
            setTimeout(type, 90);
          } else if (cb) {
            setTimeout(cb, 1000);
          }
        }
        type();
      }
      function showNext() {
        if (current < messages.length) {
          typeText(messages[current], function() {
            current++;
            showNext();
          });
        } else {
          if (typeof animateHeart === 'function') animateHeart();
        }
      }
      showNext();
      function animateHeart() {
        var heartCenterX = galaxyCanvas.width / 2;
        var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
        var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
        var heartPositions = [];
        for (let i = 0; i < dots.length; i++) {
          let t = Math.PI * 2 * (i / dots.length);
          let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
          let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          heartPositions.push({x, y});
        }
        let steps = 14;
        let step = 0;
        function moveDotsToHeart() {
          for (let i = 0; i < dots.length; i++) {
            let dot = dots[i];
            let target = heartPositions[i];
            dot.x += (target.x - dot.x) / (steps - step + 1);
            dot.y += (target.y - dot.y) / (steps - step + 1);
          }
          step++;
          if (step < steps) {
            requestAnimationFrame(moveDotsToHeart);
          }
        }
        moveDotsToHeart();
      }
    }
  });
});
