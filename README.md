# Stellar - A 3D & GLSL Shader Showcase

A fully responsive, single-page "tech-style" landing page designed to demonstrate advanced front-end techniques. This project showcases the seamless integration of modern web design with real-time 3D graphics using **Three.js** and custom **GLSL shaders**.

---

### ✨ Key Features

*   **Real-time 3D Graphics:** A main scene rendered with **Three.js**, the industry-standard WebGL library.
*   **Interactive Mouse-Reactive Object:** A central `TorusKnot` 3D object that subtly rotates and shifts in response to the user's mouse position.
*   **Custom GLSL Fragment Shader:** A dynamic, animated "Starfield/Nebula" background created with a custom GLSL shader running on the GPU.
*   **Post-Processing Pipeline:** A professional graphics technique using the Three.js `EffectComposer` to stack multiple visual effects.
*   **Stacked Shaders (CRT Effect):** A second GLSL shader is applied over the entire scene as a post-processing step, adding a retro-tech CRT monitor effect with scan lines and a vignette.
*   **Modern CSS:** Features a "glassmorphism" sticky header, responsive layouts with Flexbox, and smooth animations.
*   **Scroll-Based Animations:** Content sections gracefully fade into view on scroll, powered by the efficient `IntersectionObserver` API.

### 🎯 Focus: How to Use a Fragment Shader in an HTML `<script>` Tag

This repository's primary goal is to provide a clear, working example of this powerful technique. Here is the three-step process used in this project:

#### 1. Store the GLSL Code in a `<script>` Tag

The GLSL shader code is written directly inside a `<script>` tag in the HTML file. The `type` attribute is set to `x-shader/x-fragment` to tell the browser not to execute it as JavaScript. The `id` attribute allows us to easily grab its content later.

```html
<script id="starfieldFragmentShader" type="x-shader/x-fragment">
    // 'uniforms' are variables passed from JavaScript into the shader.
    uniform float u_time;
    uniform vec2 u_resolution;

    // ... the rest of the GLSL code ...

    void main() {
        // This code runs for every pixel on the screen.
        gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); // Example: makes every pixel red
    }
</script>
2. Access the Shader Code in JavaScript
In the main JavaScript logic, we can get the GLSL code as a simple string by selecting the script tag by its ID and accessing its textContent.
code
JavaScript
const fragmentShaderCode = document.getElementById('starfieldFragmentShader').textContent;```

#### 3. Create a `ShaderMaterial` in Three.js

Three.js makes it easy to use this code. We create a `ShaderMaterial` and pass our GLSL code string to the `fragmentShader` property. We also pass our "uniforms," which are the variables (like time and resolution) that bridge our JavaScript with the shader.

```javascript
const shaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
        u_time: { value: 0.0 },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    },
    fragmentShader: fragmentShaderCode // Pass the string from Step 2 here
});

This material can then be applied to any mesh (in our case, a full-screen plane) to render the effect.

🛠️ Technologies Used
HTML5
CSS3 (Custom Properties, Flexbox, Glassmorphism)
JavaScript (ES6+) (IntersectionObserver, async/await via modules)
Three.js (r128): The core 3D library, loaded via CDN and ES6 modules.
GLSL (OpenGL Shading Language): The language used for writing the custom fragment shaders.

🚀 How to Run
No build steps are required. Simply open the main HTML file in any modern web browser that supports WebGL.
Acknowledgments
Built with the incredible Three.js library.
Shader concepts and inspiration are drawn from the amazing community of artists on Shadertoy.
