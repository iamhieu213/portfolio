#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uTexture;
uniform vec3 uColor;

varying vec2 vUv;

void main() {
    vec4 texColor = texture2D(uTexture, vUv);
    
    // Discard transparent background pixels
    if (texColor.a < 0.05) {
        discard;
    }
    
    float progress = getProgress();
    
    vec3 finalColor = texColor.rgb * uColor;
    finalColor = applyAmbient(finalColor);
    
    gl_FragColor = vec4(finalColor, texColor.a * progress);
}
