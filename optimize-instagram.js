const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Regex to find Instagram iframes
const iframeRegex = /<iframe\s+class="testimonio-video"\s+src="(https:\/\/www\.instagram\.com\/[^"]+)"\s+frameborder="0"\s+allowfullscreen\s*>.*?<\/iframe>/gs;

html = html.replace(iframeRegex, (match, src) => {
    return `<div class="testimonio-video-placeholder" data-src="${src}">
                      <div class="video-preview-bg">
                        <svg viewBox="0 0 24 24" class="ig-icon" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                      </div>
                      <button class="btn-load-video">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" style="margin-right:8px;vertical-align:middle;">
                           <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        Ver Testimonio
                      </button>
                    </div>`;
});

// Inject CSS
const newCss = `
.testimonio-video-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  border-radius: 12px;
  min-height: 480px;
  overflow: hidden;
}
.video-preview-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}
.ig-icon {
  width: 60px;
  height: 60px;
  color: white;
  opacity: 0.8;
}
.btn-load-video {
  position: relative;
  z-index: 2;
  background: white;
  color: #dc2743;
  border: none;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  align-items: center;
}
.btn-load-video:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.2);
}
`;

html = html.replace('</style>', newCss + '\n    </style>');

// Read JS, we will re-compile it
let mainJs = fs.readFileSync('js/main.min.js', 'utf8');
const loadScript = `
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll('.btn-load-video').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const placeholder = e.target.closest('.testimonio-video-placeholder');
      const src = placeholder.getAttribute('data-src');
      placeholder.outerHTML = \`<iframe class="testimonio-video" src="\${src}" frameborder="0" allowfullscreen loading="lazy" title="Testimonio de paciente en Instagram" sandbox="allow-scripts allow-same-origin allow-popups"></iframe>\`;
    });
  });
});
`;

mainJs += loadScript.replace(/\s+/g, ' ').trim();
fs.writeFileSync('js/main.min.js', mainJs);
fs.writeFileSync('index.html', html);

console.log("Instagram testmonials optimized successfully");
