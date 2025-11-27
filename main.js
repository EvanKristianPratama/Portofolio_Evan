// Nama: Evan Kristian Pratama
// NRP: 2372047
// Cyber Portfolio with Three.js

import * as THREE from 'three';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect.js';

// Scene setup
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 30);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// ASCII Effect - Cleaner set
const effect = new AsciiEffect(renderer, ' ....1.', { invert: true });
effect.setSize(window.innerWidth, window.innerHeight);
effect.domElement.style.color = '#00ffff';
effect.domElement.style.backgroundColor = 'transparent';
effect.domElement.style.textShadow = '0 0 5px rgba(0, 255, 255, 0.5)';
effect.domElement.style.position = 'fixed';
effect.domElement.style.top = '0';
effect.domElement.style.left = '0';
effect.domElement.style.zIndex = '0';
effect.domElement.style.opacity = '0.4'; // Subtle background

// Append to ASCII background container
const asciiContainer = document.getElementById('ascii-bg');
asciiContainer.appendChild(effect.domElement);

// Create 3D Background Elements - Cyber Terrain
const backgroundGroup = new THREE.Group();

// Torus Knot (User Request)
const torusGeometry = new THREE.TorusKnotGeometry( 10, 3, 100, 16 );
const torusMaterial = new THREE.MeshBasicMaterial( { color: 0xffff00, wireframe: true } ); 
const torusKnot = new THREE.Mesh( torusGeometry, torusMaterial );
torusKnot.position.set(0, 0, 0); // Centered
backgroundGroup.add( torusKnot );

scene.add(backgroundGroup);

// Scroll-based animation variables
let scrollY = 0;
let targetScrollY = 0;

// Hacker Code Logic
const hackerCodeContainer = document.getElementById('hacker-code');

// System Info Gathering
const nav = window.navigator;
const connection = nav.connection || nav.mozConnection || nav.webkitConnection || {};
const platform = nav.platform || 'Unknown OS';
const cores = nav.hardwareConcurrency || 'Unknown';
const memory = nav.deviceMemory || 'Unknown';

// Dynamic Data Generators
let realCoordinates = null;
let weatherInfo = "WEATHER: WAITING FOR SATELLITE...";
let batteryInfo = "BATTERY: DETECTING...";

// Try to get real location and weather
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lon = position.coords.longitude.toFixed(4);
        realCoordinates = `LAT: ${lat} LON: ${lon}`;
        
        // Fetch Weather from Open-Meteo (Free, no key)
        try {
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
            const data = await response.json();
            const temp = data.current_weather.temperature;
            const wind = data.current_weather.windspeed;
            weatherInfo = `TEMP: ${temp}°C | WIND: ${wind} km/h`;
        } catch (e) {
            weatherInfo = "WEATHER: DATA ENCRYPTED";
        }
    }, (error) => {
        realCoordinates = "LOCATION: ACCESS DENIED";
        weatherInfo = "WEATHER: N/A";
    });
}

// Try to get battery status
if (navigator.getBattery) {
    navigator.getBattery().then(battery => {
        const updateBattery = () => {
            const level = Math.round(battery.level * 100);
            const status = battery.charging ? "CHARGING" : "ON BATTERY";
            batteryInfo = `PWR: ${level}% [${status}]`;
        };
        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
    });
}

const getRealTime = () => `SYS.TIME: ${new Date().toLocaleTimeString()}`;
const getRealDate = () => `SYS.DATE: ${new Date().toLocaleDateString()}`;
const getScreenRes = () => `DISPLAY: ${window.screen.width}x${window.screen.height}px`;
const getBrowserInfo = () => `AGENT: ${navigator.userAgent.split(' ')[0]}`; // Shortened
const getLanguage = () => `LANG: ${navigator.language.toUpperCase()}`;
const getConnectionType = () => connection.effectiveType ? `CONN: ${connection.effectiveType.toUpperCase()}` : "CONN: UNKNOWN";

const codeSnippets = [
    () => `SYSTEM: ${platform.toUpperCase()}`,
    () => `CPU CORES: ${cores} | MEMORY: ${memory} GB`,
    () => getRealTime(),
    () => getRealDate(),
    () => getScreenRes(),
    () => getBrowserInfo(),
    () => getLanguage(),
    () => getConnectionType(),
    () => batteryInfo,
    () => realCoordinates ? realCoordinates : "SEARCHING SATELLITE...",
    () => weatherInfo,
    () => `NETWORK SPEED: ${connection.downlink ? connection.downlink + ' Mbps' : 'CALCULATING...'}`,
    () => `LATENCY: ${connection.rtt ? connection.rtt + ' ms' : 'PINGING...'}`,
    () => `SESSION ID: ${Date.now().toString(16).toUpperCase()}`
];

window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;

    // Hacker Code Effect
    if (hackerCodeContainer) {
        if (window.scrollY > 100) {
            hackerCodeContainer.style.opacity = Math.min((window.scrollY - 100) / 500, 0.4); 
            
            if (Math.random() > 0.6) { // Randomly add lines
                const line = document.createElement('div');
                line.style.color = Math.random() > 0.95 ? '#ff0000' : '#00ff00'; // Rare red error
                
                // Get random snippet and execute if it's a function
                const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
                const text = typeof snippet === 'function' ? snippet() : snippet;
                
                line.textContent = `> ${text} [${Math.floor(Math.random() * 50)}ms]`;
                hackerCodeContainer.appendChild(line);
                
                // Keep only last 15 lines
                if (hackerCodeContainer.children.length > 15) {
                    hackerCodeContainer.removeChild(hackerCodeContainer.firstChild);
                }
            }
        } else {
            hackerCodeContainer.style.opacity = 0;
        }
    }
});

// Intersection Observer for section animations
const observerOptions = {
    threshold: 0.5, // Trigger when 50% visible
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Update Nav Dots
            const id = entry.target.getAttribute('id');
            if (id) {
                document.querySelectorAll('.nav-dot').forEach(dot => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('href') === `#${id}`) {
                        dot.classList.add('active');
                    }
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Animation loop
function animate() {
    const time = Date.now() * 0.001;
    
    // Smooth scroll interpolation
    scrollY += (targetScrollY - scrollY) * 0.05;
    const scrollProgress = scrollY / (document.body.scrollHeight - window.innerHeight);
    
    // Camera movement based on scroll
    camera.position.x = Math.sin(time * 0.2) * 2; // Gentle sway
    camera.position.y = 0; // Keep centered vertically
    camera.position.z = 40; // Fixed distance
    camera.lookAt(0, 0, 0); // Always look at center
    
    // Background group rotation
    backgroundGroup.rotation.y = time * 0.1; // Continuous rotation
    backgroundGroup.rotation.x = time * 0.05;
    
    // Animate Torus Knot
    if (torusKnot) {
        torusKnot.rotation.z += 0.02; // Extra rotation for the knot itself
    }

    effect.render(scene, camera);
    requestAnimationFrame(animate);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    effect.setSize(window.innerWidth, window.innerHeight);
});

// Loading screen logic
function startLoading() {
    const loadingScreen = document.getElementById('loading');
    const bar = document.querySelector('.progress-bar');
    const percent = document.getElementById('loading-percent');
    const msg = document.getElementById('loading-msg');
    
    const messages = [
        "LOADING KERNEL...",
        "MOUNTING VOLUMES...",
        "CONNECTING SATELLITE...",
        "DECRYPTING ASSETS...",
        "ESTABLISHING UPLINK...",
        "SYSTEM READY"
    ];

    let progress = 0;
    
    // Clear any existing interval if this is called multiple times
    if (window.loadingInterval) clearInterval(window.loadingInterval);

    window.loadingInterval = setInterval(() => {
        progress += Math.random() * 3; // Random increment
        if (progress > 100) progress = 100;
        
        if (bar) bar.style.width = `${progress}%`;
        if (percent) percent.innerText = `${Math.floor(progress)}%`;
        
        if (progress < 100 && Math.random() > 0.85) {
            if (msg) msg.innerText = messages[Math.floor(Math.random() * (messages.length - 1))];
        }

        if (progress === 100) {
            clearInterval(window.loadingInterval);
            if (msg) msg.innerText = "SYSTEM READY";
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                animate();
            }, 500);
        }
    }, 30);
}

window.addEventListener('load', startLoading);

// Fallback if already loaded
if (document.readyState === 'complete') {
    startLoading();
}

// Hacker Text Effect
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890@#$%^&*";
const hackerText = document.getElementById('hacker-text');

if (hackerText) {
    hackerText.onmouseover = event => {
        let iteration = 0;
        clearInterval(hackerText.interval);

        hackerText.interval = setInterval(() => {
            event.target.innerText = event.target.innerText
                .split("")
                .map((letter, index) => {
                    if (index < iteration) {
                        return event.target.dataset.value[index];
                    }
                    return letters[Math.floor(Math.random() * letters.length)];
                })
                .join("");

            if (iteration >= event.target.dataset.value.length) {
                clearInterval(hackerText.interval);
            }

            iteration += 1 / 3;
        }, 30);
    };
}

// Experience Duration Calculator
function updateDurations() {
    const elements = document.querySelectorAll('.calc-duration');
    const now = new Date();

    elements.forEach(el => {
        const startDateStr = el.getAttribute('data-start');
        if (!startDateStr) return;
        
        const startDate = new Date(startDateStr);
        
        let months = (now.getFullYear() - startDate.getFullYear()) * 12;
        months -= startDate.getMonth();
        months += now.getMonth();
        
        if (months < 0) months = 0;

        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;

        let durationStr = '';
        if (years > 0) {
            durationStr += `${years} yr${years > 1 ? 's' : ''} `;
        }
        if (remainingMonths > 0 || years === 0) {
            durationStr += `${remainingMonths} mos`;
        }
        
        const originalText = el.innerText.split('(')[0].trim();
        el.innerText = `${originalText} (${durationStr.trim()})`;
    });
}

// Run duration update
updateDurations();

