/**
 * HH GOA 2026 Homepage & Builder ID Generator
 * Interactive canvas halftone, risograph print effect, mouse parallax,
 * and client-side PFP / Builder ID Card rendering engine.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Main Homepage Canvas
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  const headline = document.getElementById('hero-headline');
  const infoBar = document.getElementById('info-bar');
  const logo = document.querySelector('.logo');
  const createBtn = document.getElementById('create-btn');
  const headerRight = document.querySelector('.header-right');
  const lowerSection = document.querySelector('.lower-section');
  
  // Parallax tracking variables
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  
  // Colors (synchronize with CSS)
  const COLORS = {
    primaryGreen: '#006B3C',
    darkGreen: '#004F32',
    deepGreen: '#003D29',
    brightYellow: '#FFE500',
    hotPink: '#FF008C',
    limeOlive: '#B8C900',
    warmCream: '#FFF7D6',
    black: '#111111'
  };

  /**
   * Device Pixel Ratio Scaling for crisp rendering
   */
  function resizeCanvas() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Canvas sizing with high-DPI scaling
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    
    ctx.scale(dpr, dpr);
    
    drawPosterBackground(width, height);
  }

  /**
   * Draws the flat green-lime background and halftone screens
   */
  function drawPosterBackground(width, height) {
    ctx.clearRect(0, 0, width, height);

    const boundaryY = height * 0.70; // Transition line at 70% viewport
    
    // 1. Draw solid background areas
    ctx.fillStyle = COLORS.primaryGreen;
    ctx.fillRect(0, 0, width, boundaryY);
    
    ctx.fillStyle = COLORS.limeOlive;
    ctx.fillRect(0, boundaryY, width, height - boundaryY);
    
    // 2. Halftone parameters
    const isMobile = width <= 768;
    const gridSpacing = isMobile ? 12 : 16;
    const transitionHeight = height * 0.15; // Width of transition blend area
    
    // Main headline center location
    const centerX = width / 2;
    const centerY = height * 0.45;
    
    // Loop through grid cells
    for (let x = 0; x < width; x += gridSpacing) {
      for (let y = 0; y < height; y += gridSpacing) {
        let cx = x + gridSpacing / 2;
        let cy = y + gridSpacing / 2;
        
        // Add subtle imperfect offset to mimic screen printing / risograph
        cx += (Math.random() - 0.5) * 0.6;
        cy += (Math.random() - 0.5) * 0.6;

        let drawCircle = false;
        let circleRadius = 0;
        let circleColor = '';

        // Case A: Transition zone (boundary blend between green and lime)
        if (cy >= boundaryY - transitionHeight && cy <= boundaryY) {
          const t = (cy - (boundaryY - transitionHeight)) / transitionHeight;
          circleRadius = t * (gridSpacing * 0.45);
          circleColor = COLORS.limeOlive;
          drawCircle = true;
        } 
        else if (cy >= boundaryY && cy <= boundaryY + transitionHeight) {
          const t = 1 - ((cy - boundaryY) / transitionHeight);
          circleRadius = t * (gridSpacing * 0.45);
          circleColor = COLORS.primaryGreen;
          drawCircle = true;
        }
        
        // Case B: Background halftone screen behind headline & around screen
        if (!drawCircle && cy < boundaryY - transitionHeight) {
          const dx = cx - centerX;
          const dy = cy - centerY;
          const dist = Math.sqrt((dx / 1.65) ** 2 + dy ** 2);
          
          const maxDist = Math.max(width, height) * (isMobile ? 0.6 : 0.42);
          
          if (dist < maxDist) {
            const t = 1 - (dist / maxDist);
            circleRadius = t * (gridSpacing * 0.32);
            circleColor = COLORS.darkGreen;
            drawCircle = true;
          }
        }

        if (drawCircle && circleRadius > 0.5) {
          const finalRadius = circleRadius * (0.92 + Math.random() * 0.16);
          ctx.beginPath();
          ctx.arc(cx, cy, finalRadius, 0, Math.PI * 2);
          ctx.fillStyle = circleColor;
          ctx.fill();
        }
      }
    }
  }

  // Initial Draw
  resizeCanvas();
  
  // Redraw on window resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 150);
  });

  /**
   * Subtle Mouse Parallax Animation
   */
  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return;
    targetX = (e.clientX / window.innerWidth) - 0.5;
    targetY = (e.clientY / window.innerHeight) - 0.5;
  });

  function updateParallax() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile) {
      canvas.style.transform = `translate3d(${currentX * 4}px, ${currentY * 4}px, 0)`;
      
      if (headline) {
        headline.style.transform = `translate3d(${currentX * 6}px, ${currentY * 6}px, 0) scale(1)`;
      }
      if (logo) {
        logo.style.transform = `translate3d(${currentX * -2}px, ${currentY * -2}px, 0)`;
      }
      if (headerRight) {
        headerRight.style.transform = `translate3d(${currentX * 2}px, ${currentY * 2}px, 0)`;
      }
      if (infoBar) {
        infoBar.style.transform = `translate3d(${currentX * 7}px, ${currentY * 7}px, 0)`;
      }
      if (lowerSection) {
        lowerSection.style.transform = `translate3d(${currentX * 5}px, ${currentY * 5}px, 0)`;
      }
    } else {
      canvas.style.transform = '';
      if (headline) headline.style.transform = '';
      if (logo) logo.style.transform = '';
      if (headerRight) headerRight.style.transform = '';
      if (infoBar) infoBar.style.transform = '';
      if (lowerSection) lowerSection.style.transform = '';
    }
    
    requestAnimationFrame(updateParallax);
  }
  
  requestAnimationFrame(updateParallax);

  // ==========================================================================
  // Builder ID Generator Modal & Ticket Compositing Engine
  // ==========================================================================

  const generatorModal = document.getElementById('generator-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');

  const photoUpload = document.getElementById('photo-upload');
  const startCameraBtn = document.getElementById('start-camera-btn');
  const cameraViewport = document.getElementById('camera-viewport');
  const webcamVideo = document.getElementById('webcam-video');
  const snapPhotoBtn = document.getElementById('snap-photo-btn');

  const builderNameInput = document.getElementById('builder-name');
  const builderRoleSelect = document.getElementById('builder-role');
  const builderGithubInput = document.getElementById('builder-github');
  const builderTwitterInput = document.getElementById('builder-twitter');
  const generateCardBtn = document.getElementById('generate-card-btn');

  const ticketCanvas = document.getElementById('ticket-canvas');
  const ticketCtx = ticketCanvas.getContext('2d');
  const downloadCardBtn = document.getElementById('download-card-btn');
  const shareXBtn = document.getElementById('share-x-btn');

  let userImage = null;
  let webcamStream = null;

  // Open Modal triggers
  function openModal() {
    generatorModal.classList.remove('hidden');
    generatorModal.setAttribute('aria-hidden', 'false');
    renderTicketPass();
  }

  function closeModal() {
    generatorModal.classList.add('hidden');
    generatorModal.setAttribute('aria-hidden', 'true');
    stopWebcam();
  }

  if (createBtn) createBtn.addEventListener('click', openModal);
  if (headline) headline.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // File Upload Handling
  photoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const img = new Image();
        img.onload = () => {
          userImage = img;
          stopWebcam();
          cameraViewport.classList.add('hidden');
          renderTicketPass();
        };
        img.src = evt.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Camera Handling
  startCameraBtn.addEventListener('click', async () => {
    if (cameraViewport.classList.contains('hidden')) {
      cameraViewport.classList.remove('hidden');
      try {
        webcamStream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
        webcamVideo.srcObject = webcamStream;
      } catch (err) {
        alert('Could not access camera. Please upload a photo instead.');
        cameraViewport.classList.add('hidden');
      }
    } else {
      stopWebcam();
      cameraViewport.classList.add('hidden');
    }
  });

  snapPhotoBtn.addEventListener('click', () => {
    if (webcamVideo.srcObject) {
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = webcamVideo.videoWidth || 640;
      tempCanvas.height = webcamVideo.videoHeight || 480;
      const tempCtx = tempCanvas.getContext('2d');
      tempCtx.drawImage(webcamVideo, 0, 0, tempCanvas.width, tempCanvas.height);

      const img = new Image();
      img.onload = () => {
        userImage = img;
        stopWebcam();
        cameraViewport.classList.add('hidden');
        renderTicketPass();
      };
      img.src = tempCanvas.toDataURL('image/png');
    }
  });

  function stopWebcam() {
    if (webcamStream) {
      webcamStream.getTracks().forEach(track => track.stop());
      webcamStream = null;
    }
    webcamVideo.srcObject = null;
  }

  // Input Change Listeners for Real-time Card Updating
  [builderNameInput, builderRoleSelect, builderGithubInput, builderTwitterInput].forEach(elem => {
    if (elem) {
      elem.addEventListener('input', renderTicketPass);
      elem.addEventListener('change', renderTicketPass);
    }
  });

  generateCardBtn.addEventListener('click', () => {
    renderTicketPass();
    // Smooth scroll to preview on mobile view
    if (window.innerWidth <= 768) {
      ticketCanvas.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /**
   * Main Ticket Pass Compositing Engine
   * Draws a 600x800 high-resolution official HH GOA 2026 Builder Badge
   */
  function renderTicketPass() {
    const w = 600;
    const h = 800;
    ticketCanvas.width = w;
    ticketCanvas.height = h;

    ticketCtx.clearRect(0, 0, w, h);

    // 1. Background Layers
    const splitY = 560;
    ticketCtx.fillStyle = COLORS.primaryGreen;
    ticketCtx.fillRect(0, 0, w, splitY);

    ticketCtx.fillStyle = COLORS.limeOlive;
    ticketCtx.fillRect(0, splitY, w, h - splitY);

    // Halftone dots in background transition
    const step = 14;
    for (let x = 0; x < w; x += step) {
      for (let y = splitY - 80; y < splitY + 80; y += step) {
        if (y < splitY) {
          const t = (y - (splitY - 80)) / 80;
          ticketCtx.fillStyle = COLORS.limeOlive;
          ticketCtx.beginPath();
          ticketCtx.arc(x + step / 2, y + step / 2, t * 5.5, 0, Math.PI * 2);
          ticketCtx.fill();
        } else {
          const t = 1 - ((y - splitY) / 80);
          ticketCtx.fillStyle = COLORS.primaryGreen;
          ticketCtx.beginPath();
          ticketCtx.arc(x + step / 2, y + step / 2, t * 5.5, 0, Math.PI * 2);
          ticketCtx.fill();
        }
      }
    }

    // Outer Card Border
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 6;
    ticketCtx.strokeRect(3, 3, w - 6, h - 6);

    // 2. Top Banner Header
    ticketCtx.fillStyle = COLORS.darkGreen;
    ticketCtx.fillRect(0, 0, w, 70);
    ticketCtx.beginPath();
    ticketCtx.moveTo(0, 70);
    ticketCtx.lineTo(w, 70);
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 4;
    ticketCtx.stroke();

    ticketCtx.fillStyle = COLORS.brightYellow;
    ticketCtx.font = 'bold 22px "Bowlby One SC", sans-serif';
    ticketCtx.textAlign = 'left';
    ticketCtx.fillText('2:47 PM STUDIO', 24, 45);

    ticketCtx.fillStyle = COLORS.warmCream;
    ticketCtx.font = '600 14px "IBM Plex Mono", monospace';
    ticketCtx.textAlign = 'right';
    ticketCtx.fillText('OFFICIAL BUILDER PASS', w - 24, 44);

    // Title Headline
    ticketCtx.fillStyle = COLORS.brightYellow;
    ticketCtx.font = '500 42px "Bodoni Moda", serif';
    ticketCtx.textAlign = 'center';
    ticketCtx.fillText('HH GOA 2026', w / 2, 118);

    // 3. Photo Frame (Size: 280x280 centered at x = 160, y = 140)
    const px = 160;
    const py = 140;
    const pw = 280;
    const ph = 280;

    // Pink Offset Shadow
    ticketCtx.fillStyle = COLORS.hotPink;
    ticketCtx.fillRect(px + 8, py + 8, pw, ph);

    // Photo Box Background
    ticketCtx.fillStyle = COLORS.deepGreen;
    ticketCtx.fillRect(px, py, pw, ph);
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 4;
    ticketCtx.strokeRect(px, py, pw, ph);

    // Render User Photo or Default Avatar Placeholder
    if (userImage) {
      ticketCtx.save();
      ticketCtx.beginPath();
      ticketCtx.rect(px, py, pw, ph);
      ticketCtx.clip();

      // Cover Scaling Math
      const imgAspect = userImage.width / userImage.height;
      const boxAspect = pw / ph;
      let drawW, drawH, drawX, drawY;

      if (imgAspect > boxAspect) {
        drawH = ph;
        drawW = ph * imgAspect;
        drawX = px - (drawW - pw) / 2;
        drawY = py;
      } else {
        drawW = pw;
        drawH = pw / imgAspect;
        drawX = px;
        drawY = py - (drawH - ph) / 2;
      }

      ticketCtx.drawImage(userImage, drawX, drawY, drawW, drawH);
      ticketCtx.restore();
    } else {
      // Placeholder graphic
      ticketCtx.fillStyle = COLORS.brightYellow;
      ticketCtx.font = 'bold 72px "Bodoni Moda", serif';
      ticketCtx.textAlign = 'center';
      const nameVal = (builderNameInput.value || 'GOA').trim();
      const initial = nameVal.charAt(0).toUpperCase();
      ticketCtx.fillText(initial, px + pw / 2, py + ph / 2 + 24);

      ticketCtx.fillStyle = COLORS.warmCream;
      ticketCtx.font = '12px "IBM Plex Mono", monospace';
      ticketCtx.fillText('NO PHOTO UPLOADED', px + pw / 2, py + ph - 20);
    }

    // 4. Builder Metadata Information Area
    const nameText = (builderNameInput.value || 'SATOSHI NAKAMOTO').toUpperCase();
    const roleText = (builderRoleSelect.value || 'BUILDER').toUpperCase();
    const githubText = (builderGithubInput.value || '@satoshi').trim();
    const twitterText = (builderTwitterInput.value || '@satoshi').trim();

    // Role Badge Banner
    const badgeW = 180;
    const badgeH = 34;
    const badgeX = (w - badgeW) / 2;
    const badgeY = 445;

    ticketCtx.fillStyle = COLORS.hotPink;
    ticketCtx.fillRect(badgeX + 4, badgeY + 4, badgeW, badgeH);

    ticketCtx.fillStyle = COLORS.brightYellow;
    ticketCtx.fillRect(badgeX, badgeY, badgeW, badgeH);
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 3;
    ticketCtx.strokeRect(badgeX, badgeY, badgeW, badgeH);

    ticketCtx.fillStyle = COLORS.darkGreen;
    ticketCtx.font = 'bold 15px "Bowlby One SC", sans-serif';
    ticketCtx.textAlign = 'center';
    ticketCtx.fillText(roleText, w / 2, badgeY + 23);

    // Builder Name
    ticketCtx.font = '700 32px "Bodoni Moda", serif';
    ticketCtx.textAlign = 'center';
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 3;
    ticketCtx.strokeText(nameText, w / 2, 515);
    ticketCtx.fillStyle = COLORS.brightYellow;
    ticketCtx.fillText(nameText, w / 2, 515);

    // Social Handles Box
    const handlesY = 550;
    ticketCtx.fillStyle = COLORS.warmCream;
    ticketCtx.font = '600 15px "IBM Plex Mono", monospace';
    ticketCtx.textAlign = 'center';
    ticketCtx.fillText(`GH: ${githubText}   •   𝕏: ${twitterText}`, w / 2, handlesY);

    // 5. Card Footer Strip
    ticketCtx.fillStyle = COLORS.darkGreen;
    ticketCtx.fillRect(20, 680, w - 40, 75);
    ticketCtx.strokeStyle = COLORS.black;
    ticketCtx.lineWidth = 3;
    ticketCtx.strokeRect(20, 680, w - 40, 75);

    ticketCtx.fillStyle = COLORS.brightYellow;
    ticketCtx.font = '700 15px "IBM Plex Mono", monospace';
    ticketCtx.textAlign = 'center';
    ticketCtx.fillText('GOA, INDIA   •   28 — 31 OCT 2026', w / 2, 712);

    ticketCtx.fillStyle = COLORS.hotPink;
    ticketCtx.font = 'bold 16px "Space Mono", monospace';
    ticketCtx.fillText('#FrameInGoa', w / 2, 738);
  }

  // Initial Ticket Render
  renderTicketPass();

  // Download Handler
  downloadCardBtn.addEventListener('click', () => {
    renderTicketPass();
    const dataUrl = ticketCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    const nameClean = (builderNameInput.value || 'builder').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    a.download = `HH_GOA_2026_PASS_${nameClean}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });

  // X Share Handler
  shareXBtn.addEventListener('click', () => {
    const nameVal = (builderNameInput.value || 'Builder').trim();
    const tweetText = `Just generated my official Builder Pass for HH GOA 2026 (@247PMStudio)! Excited to build & create in Goa. 🌴🔥\n\n#FrameInGoa #HHGoa2026`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  });
});
