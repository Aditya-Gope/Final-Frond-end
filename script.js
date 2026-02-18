/* =========================================
   EyeCare Interactive Logic (script.js)
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DOM Elements ---
    const loginForm = document.getElementById('loginForm');
    const loginPage = document.getElementById('login-page');
    const navbar = document.getElementById('navbar');
    const mainContent = document.getElementById('main-content');
    
    // Find the "New Eye Scan" button in the dashboard
    // We target it by looking for the button inside the main-content that has the blue background
    const newScanBtn = mainContent.querySelector('button.bg-blue-600');

    // --- 2. Login & Logout Handling ---
    // We attach the event listener here instead of using inline HTML for cleaner code
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent page refresh
            
            // Fade out login, fade in dashboard
            loginPage.classList.add('hidden');
            navbar.classList.remove('hidden');
            mainContent.classList.remove('hidden');
        });
    }

    // Attach logout to the window object so the inline HTML onclick="logout()" still works
    window.logout = function() {
        navbar.classList.add('hidden');
        mainContent.classList.add('hidden');
        loginPage.classList.remove('hidden');
        loginForm.reset();
    };

    // --- 3. New Scan Flow & AI Simulation ---
    if (newScanBtn) {
        newScanBtn.addEventListener('click', () => {
            openScanModal();
        });
    }

    function openScanModal() {
        // Create a full-screen modal dynamically
        const modal = document.createElement('div');
        modal.id = 'scan-modal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in';
        
        modal.innerHTML = `
            <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative">
                <button id="close-modal" class="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold">&times;</button>
                
                <div id="step-1" class="text-center">
                    <h2 class="text-xl font-bold text-gray-900 mb-2">Upload Eye Image</h2>
                    <p class="text-gray-500 text-sm mb-6">Supported formats: JPG, PNG</p>
                    
                    <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-blue-500 transition cursor-pointer" id="drop-zone">
                        <div class="text-4xl mb-3">📷</div>
                        <p class="text-gray-700 font-medium">Click to upload image</p>
                        <input type="file" id="file-input" class="hidden" accept="image/png, image/jpeg">
                    </div>
                </div>

                <div id="step-2" class="hidden text-center">
                    <h2 class="text-xl font-bold text-gray-900 mb-4">Analyzing with AI...</h2>
                    <div class="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                        <div class="bg-blue-600 h-2.5 rounded-full" id="progress-bar" style="width: 0%"></div>
                    </div>
                    <p class="text-sm text-gray-500">Scanning for anomalies...</p>
                </div>

                <div id="step-3" class="hidden text-center">
                    <div class="text-5xl mb-4">✅</div>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">Analysis Complete</h2>
                    <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                        <p class="text-green-800 font-medium text-lg">Eye Health Score: <span class="font-bold">92/100</span></p>
                        <p class="text-green-600 text-sm mt-1">No major conditions detected. Your eye appears healthy!</p>
                    </div>
                    <button id="finish-btn" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition">
                        Return to Dashboard
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // --- Modal Event Listeners ---
        
        // Close Modal
        document.getElementById('close-modal').addEventListener('click', () => {
            modal.remove();
        });

        // Trigger file input when clicking the drop zone
        const dropZone = document.getElementById('drop-zone');
        const fileInput = document.getElementById('file-input');
        
        dropZone.addEventListener('click', () => fileInput.click());

        // Handle File Selection and start "AI Analysis"
        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                startAIAnalysis();
            }
        });

        function startAIAnalysis() {
            // Hide Step 1, Show Step 2
            document.getElementById('step-1').classList.add('hidden');
            document.getElementById('step-2').classList.remove('hidden');

            const progressBar = document.getElementById('progress-bar');
            let progress = 0;

            // Simulate AI processing time with an interval
            const interval = setInterval(() => {
                progress += Math.random() * 15; // Random increments for realism
                if (progress > 100) progress = 100;
                
                progressBar.style.width = `${progress}%`;

                if (progress === 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        // Hide Step 2, Show Step 3 (Results)
                        document.getElementById('step-2').classList.add('hidden');
                        document.getElementById('step-3').classList.remove('hidden');
                        
                        // Update Dashboard stats to reflect the new scan
                        updateDashboardStats();
                    }, 500); // Brief pause at 100% before showing results
                }
            }, 300); // Updates every 300ms
        }

        // Finish button closes the modal
        document.getElementById('finish-btn').addEventListener('click', () => {
            modal.remove();
        });
    }

    // --- 4. Update Dashboard Function ---
    function updateDashboardStats() {
        // Find the stats on the dashboard and update them to look like a scan was performed
        const statsContainers = mainContent.querySelectorAll('.text-2xl.font-bold.text-gray-900');
        
        if(statsContainers.length >= 4) {
            statsContainers[0].innerText = "1";       // Total Scans
            statsContainers[1].innerText = "92";      // Average Score
            statsContainers[2].innerText = "Today";   // Last Scan (Note: this element is text-lg in HTML, so we use a broader selector or just rely on DOM structure. In the exact HTML provided, it's the 3rd bold text block).
            statsContainers[2].classList.add('text-lg'); 
            statsContainers[2].classList.remove('text-2xl');
            statsContainers[3].innerText = "0";       // Active Issues
        }
    }
});