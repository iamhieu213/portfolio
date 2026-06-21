import { resources } from "../../../utils/resources";
import { Mesh, Vector3, Euler, Group, ShaderMaterial, LinearSRGBColorSpace, Color, PlaneGeometry, Quaternion } from "three";
import { scene } from "../../core/scene";
import { animations } from "./animations";
import { sceneWeights, sceneWeightsInOut } from "../../../animations/scenes";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import { face } from "./face";
import { leftDesktop as avatarLeftDesktop } from "./left-desktop";
import matcapVertexShader from "../../shaders/avatar-matcap/vertex.glsl";
import matcapFragmentShader from "../../shaders/avatar-matcap/fragment.glsl";
import headVertexShader from "../../shaders/avatar-head/vertex.glsl";
import headFragmentShader from "../../shaders/avatar-head/fragment.glsl";
import decalVertexShader from "../../shaders/avatar-decal/vertex.glsl";
import decalFragmentShader from "../../shaders/avatar-decal/fragment.glsl";
import gsap from "gsap";
import { aboutProgress } from "../../../animations/transitions/about";
//import { avatarHologram } from "./hologram";

import type { Material, Bone, Texture } from "three";

const findBone = (mesh: Mesh, name: string): Bone | null => {
  let bone = mesh.getObjectByName(name) as Bone | null;
  if (!bone) {
    const lowerName = name.toLowerCase();
    mesh.traverse((child) => {
      if (!bone && (child as any).isBone && child.name.toLowerCase().includes(lowerName)) {
        bone = child as Bone;
      }
    });
  }
  return bone;
};

let mesh: Mesh | null = null;
let rightHandBone: Bone | null = null;
let textMesh: Mesh | null = null;
let logoMesh: Mesh | null = null;
let spine2Bone: Bone | null = null;
let leftArmBone: Bone | null = null;

const tIdleIntensity = { value: 0 };

const waypointsPosition = new Vector3();
const waypointsRotation = new Euler();
const transform = new Group();
const uniforms = { uProgress: { value: 0 }, uAmbientStrength: { value: 0 } };
const contactPosition = new Vector3(0, -13, 0);
const contactRotation = new Euler(0, -Math.PI, 0);

const init = () => {
  setupMesh();
  animations.init();
  face.init();
  avatarLeftDesktop.init();
  gsap.ticker.add(tick);
};

const getMaterial = (name: string): Material | null => {
  if (name === "face") return face.getMaterial();
  if (name === "head") {
    const texture = resources.items["head-texture"];
    texture.flipY = false;
    texture.colorSpace = LinearSRGBColorSpace;
    texture.generateMipmaps = false;
    return new ShaderMaterial({
      vertexShader: headVertexShader,
      fragmentShader: headFragmentShader,
      transparent: true,
      uniforms: {
        uHeadTexture: { value: texture },
        ...uniforms,
      },
    });
  }

  const tex = resources.items["matcap-black"];
  tex.colorSpace = LinearSRGBColorSpace;
  tex.generateMipmaps = false;

  return new ShaderMaterial({
    vertexShader: matcapVertexShader,
    fragmentShader: matcapFragmentShader,
    transparent: true,
    uniforms: {
      uMatcap: { value: tex },
      uColor: { value: new Color(1, 1, 1) },
      ...uniforms,
    },
  });
};

const assignMatcap = (child: Mesh): boolean => {
  let tex: Texture | null = null;

  if (child.name === "black") {
    tex = resources.items["matcap-black"];
  } else if (child.name === "gray") {
    // Shirt is gray, but we use matcap-white so the red color tint is bright and vibrant!
    tex = resources.items["matcap-white"];
  } else if (child.name === "skin") {
    tex = resources.items["matcap-skin"];
  } else if (child.name === "white") {
    tex = resources.items["matcap-white"];
  }

  if (tex) {
    tex.colorSpace = LinearSRGBColorSpace;
    child.userData.matcap = tex;
    return true;
  }

  return false;
};

const setupMesh = () => {
  if (mesh) return;
  const resource = resources.items["avatar-model"];
  mesh = cloneSkeleton(resource.scene.children[0]) as Mesh;

  mesh.frustumCulled = false;

  mesh.traverse((child) => {
    if (child instanceof Mesh) {
      const mat = getMaterial(child.name);
      if (!mat) return;
      child.material = mat;
      child.frustumCulled = false;
      child.renderOrder = child.name === "face" ? 25 : 24;

      const hasMatcap = assignMatcap(child);
      if (hasMatcap) {
        child.onBeforeRender = () => {
          child.material.uniforms.uMatcap.value = child.userData.matcap;
          if (child.name === "gray") {
            // Shirt mesh is gray
            child.material.uniforms.uColor.value.set("#c8102e");
          } else {
            // Keep other parts (like white shoes) white
            child.material.uniforms.uColor.value.set("#ffffff");
          }
        };
      }
    }
  });

  const brain = mesh.getObjectByName("brain") as Mesh;
  if (brain) {
    mesh.remove(brain);
  }

  mesh.rotation.z = 0;

  transform.add(mesh);

  rightHandBone = mesh.getObjectByName("bone-right-hand") as Bone;

  spine2Bone = findBone(mesh, "spine2Bone");
  leftArmBone = findBone(mesh, "leftArmBone");

  console.log("Avatar initialization debug:");
  console.log("- spine2Bone found:", !!spine2Bone, spine2Bone ? `name: ${spine2Bone.name}, scale: (${spine2Bone.scale.x}, ${spine2Bone.scale.y}, ${spine2Bone.scale.z})` : "not found");
  console.log("- leftArmBone found:", !!leftArmBone, leftArmBone ? `name: ${leftArmBone.name}, scale: (${leftArmBone.scale.x}, ${leftArmBone.scale.y}, ${leftArmBone.scale.z})` : "not found");

  if (spine2Bone) {
    const textTex = resources.items["hust-text"];
    textTex.colorSpace = LinearSRGBColorSpace;
    textTex.generateMipmaps = false;

    const textGeo = new PlaneGeometry(0.18, 0.05);
    const textMat = new ShaderMaterial({
      vertexShader: decalVertexShader,
      fragmentShader: decalFragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTexture: { value: textTex },
        uColor: { value: new Color("#ffffff") },
        ...uniforms,
      },
    });

    textMesh = new Mesh(textGeo, textMat);
    textMesh.renderOrder = 27; // Ensure it renders on top of the shirt
    scene.instance.add(textMesh);
  }

  if (leftArmBone) {
    const logoTex = resources.items["hust-logo"];
    logoTex.colorSpace = LinearSRGBColorSpace;
    logoTex.generateMipmaps = false;

    const logoGeo = new PlaneGeometry(0.09, 0.09);
    const logoMat = new ShaderMaterial({
      vertexShader: decalVertexShader,
      fragmentShader: decalFragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTexture: { value: logoTex },
        uColor: { value: new Color("#ffffff") },
        ...uniforms,
      },
    });

    logoMesh = new Mesh(logoGeo, logoMat);
    logoMesh.renderOrder = 27; // Ensure it renders on top of the shirt
    scene.instance.add(logoMesh);
  }

  scene.instance.add(transform);
};

const tempBonePos = new Vector3();
const tempLocalOffset = new Vector3();
const tempLocalRotQuat = new Quaternion();
const rootQuat = new Quaternion();

const tick = () => {
  animations.update();

  const isContact = sceneWeights.contact > 0.001;

  if (isContact) {
    transform.position.copy(contactPosition);
    transform.rotation.copy(contactRotation);
    uniforms.uProgress.value = 0;
    uniforms.uAmbientStrength.value = 0;
    transform.visible = true;
    if (textMesh) textMesh.visible = false;
    if (logoMesh) logoMesh.visible = false;
    return;
  }

  transform.position.copy(waypointsPosition);
  transform.rotation.copy(waypointsRotation);

  //uniforms.uProgress.value = sceneWeightsInOut.about.in * 1.1 - 0.1;
  uniforms.uProgress.value = aboutProgress.value * 1.1 - 0.1;
  uniforms.uAmbientStrength.value = sceneWeightsInOut.about.in;

  if (!mesh) return;
  
  const isHidden = uniforms.uProgress.value > 0.999 && sceneWeights.contact > 0.99;
  if (isHidden) {
    mesh.visible = false;
    if (textMesh) textMesh.visible = false;
    if (logoMesh) logoMesh.visible = false;
  } else {
    mesh.visible = true;
    if (textMesh) textMesh.visible = true;
    if (logoMesh) logoMesh.visible = true;

    // Force skeletal world matrix update after animation frame
    mesh.updateMatrixWorld(true);
    
    // Get the world rotation of the avatar root group
    transform.getWorldQuaternion(rootQuat);

    // Sync HUST Chest Text Decal (Chest is spine2Bone)
    if (textMesh && spine2Bone) {
      spine2Bone.getWorldPosition(tempBonePos);

      // Local offset relative to the avatar root (X: wearer's left/viewer's right, Y: up, Z: forward)
      tempLocalOffset.set(0.06, 0.05, 0.14);
      tempLocalOffset.applyQuaternion(rootQuat);

      textMesh.position.copy(tempBonePos).add(tempLocalOffset);
      textMesh.quaternion.copy(rootQuat);

      // Small rotation adjustment to face slightly up/left
      tempLocalRotQuat.setFromEuler(new Euler(0.0, -0.1, 0.0));
      textMesh.quaternion.multiply(tempLocalRotQuat);
    }

    // Sync HUST Sleeve Logo Decal (Left upper arm is leftArmBone)
    if (logoMesh && leftArmBone) {
      leftArmBone.getWorldPosition(tempBonePos);

      // Local offset relative to the avatar root (X: outer side, Y: down arm, Z: slightly forward)
      tempLocalOffset.set(0.09, -0.05, 0.01);
      tempLocalOffset.applyQuaternion(rootQuat);

      logoMesh.position.copy(tempBonePos).add(tempLocalOffset);
      
      // Face outward to the side (rotated 90 degrees around Y relative to root)
      logoMesh.quaternion.copy(rootQuat);
      tempLocalRotQuat.setFromEuler(new Euler(0.0, Math.PI / 2, 0.0));
      logoMesh.quaternion.multiply(tempLocalRotQuat);
    }
  }
};

const destroy = () => {
  if (textMesh) {
    scene.instance.remove(textMesh);
    textMesh = null;
  }
  if (logoMesh) {
    scene.instance.remove(logoMesh);
    logoMesh = null;
  }
  face.destroy();
  gsap.ticker.remove(tick);
};

export const avatar = {
  init,
  destroy,
  getMesh: () => mesh,
  getRightHandBone: () => rightHandBone,
  tIdleIntensity,
  waypointsPosition,
  waypointsRotation,
  uniforms,
  transform,
};
