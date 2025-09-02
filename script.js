document.addEventListener('DOMContentLoaded', () => {

            if (typeof THREE === 'undefined') {
                console.error("Three.js library not loaded.");
                return;
            }

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 5;

            const renderer = new THREE.WebGLRenderer({
                canvas: document.querySelector('#hero-canvas'),
                alpha: true
            });
            renderer.setSize(window.innerWidth, window.innerHeight);

            // ==========================================================================
            // <!-- NEW SECTION START -->
            // 1. SETUP FOR THE SHADER BACKGROUND
            // ==========================================================================

            // This is our clock to keep track of time for the animation.
            const clock = new THREE.Clock();

            // These are the "uniforms" we will pass to our shader. They are the bridge
            // between our JavaScript and the GLSL code running on the GPU.
            const shaderUniforms = {
                u_time: { value: 0.0 },
                u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
            };

            // Create a simple plane geometry that fills the entire screen.
            const backgroundGeometry = new THREE.PlaneGeometry(window.innerWidth, window.innerHeight);

            // Create the special ShaderMaterial.
            const backgroundMaterial = new THREE.ShaderMaterial({
                uniforms: shaderUniforms,
                // We get the shader code from our <script> tag using its ID.
                fragmentShader: document.getElementById('fragmentShader').textContent
            });

            // Create the final mesh for our background and add it to the scene.
            const backgroundMesh = new THREE.Mesh(backgroundGeometry, backgroundMaterial);
            // Position it so it's always at the back, filling the view. We push it back slightly.
            backgroundMesh.position.z = -1;
            scene.add(backgroundMesh);

            // <!-- NEW SECTION END -->


            // ==========================================================================
            // 2. SETUP FOR THE 3D OBJECT (Torus Knot)
            // This code is mostly the same as before.
            // ==========================================================================

            const geometry = new THREE.TorusKnotGeometry(1.8, 0.6, 100, 16);
            const material = new THREE.MeshStandardMaterial({
                color: 0x0077ff,
                metalness: 0.7,
                roughness: 0.2
            });
            const torusKnot = new THREE.Mesh(geometry, material);
            scene.add(torusKnot);

            const pointLight = new THREE.PointLight(0xffffff, 1.5);
            pointLight.position.set(5, 5, 5);
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            scene.add(pointLight, ambientLight);

            // ==========================================================================
            // 3. ANIMATION LOOP AND INTERACTIVITY
            // ==========================================================================
            
            const mouse = { x: 0, y: 0 };
            document.addEventListener('mousemove', (event) => {
                mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
                mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
            });

            function animate() {
                requestAnimationFrame(animate);

                // <!-- NEW SECTION START -->
                // Update the 'u_time' uniform for our background shader on every frame.
                // The getElapsedTime() method gives us the total time passed in seconds.
                shaderUniforms.u_time.value = clock.getElapsedTime();
                // <!-- NEW SECTION END -->

                torusKnot.rotation.y += 0.001;
                torusKnot.rotation.x += 0.0005;
                torusKnot.rotation.y += (mouse.x * 0.5 - torusKnot.rotation.y) * 0.1;
                torusKnot.rotation.x += (mouse.y * 0.5 - torusKnot.rotation.x) * 0.1;

                renderer.render(scene, camera);
            }
            animate();

            // ==========================================================================
            // 4. RESPONSIVENESS & SCROLL OBSERVER (Unchanged)
            // ==========================================================================

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
                
                // <!-- NEW SECTION START -->
                // Update the shader's resolution uniform when the window is resized.
                shaderUniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
                // We also need to resize the background plane itself.
                backgroundMesh.geometry.dispose(); // Clean up the old geometry
                backgroundMesh.geometry = new THREE.PlaneGeometry(window.innerWidth, window.innerHeight);
                // <!-- NEW SECTION END -->
            });
            
            const fadeElements = document.querySelectorAll('.fade-in');
            const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            fadeElements.forEach(el => observer.observe(el));
        });