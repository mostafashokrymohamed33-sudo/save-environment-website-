'use client'

import * as THREE from "three";
import { useEffect, useRef } from "react";
import {GLTFLoader}from 'three/examples/jsm/loaders/GLTFLoader' ;
import { FlyControls } from "three/addons/controls/FlyControls.js";

export default function ThreeScene() {
  const canvasRef = useRef(null);
  const modelRef =useRef(null);

  useEffect(() => {

    const scene = new THREE.Scene();
    const camera =new THREE.PerspectiveCamera(35,window.innerWidth/window.innerHeight,1,1000);
    camera.position.x=0
    camera.position.y=-3
    camera.position.z=6

    const spotLight =new THREE.SpotLight('rgba(225,225,225)',30,50,0.5,0.2);
    spotLight.position.set(0,5,0);
    scene.add(spotLight);

    const pointLight =new THREE.PointLight("rgba(255, 255, 255, 1)",100);
    pointLight.position.set(4,-5,5);
    scene.add(pointLight)


    const loader =new GLTFLoader()
    loader.load('lowpoly_origami_planet_earth/scene.gltf',(glft)=>{
      const mesh =glft.scene;
      mesh.position.set(0,0,0);
      mesh.scale.set(1.5,1,1);

      modelRef.current=mesh;

      scene.add(mesh);
    })








    
    const renderer=new THREE.WebGLRenderer({canvas:canvasRef.current,antialias:true,alpha:true});
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.setSize(window.innerWidth,window.innerHeight);
    renderer.setClearColor(0x000000,0);
    renderer.setPixelRatio(window.devicePixelRatio);


    // const controls = new FlyControls(camera, renderer.domElement);
    // controls.movementSpeed = 10;
    // controls.rollSpeed = 0.5;
    // controls.dragToLook = true; // مهم جداً


    const clock = new THREE.Clock();  
    function animate(){
      requestAnimationFrame(animate);
      const elapsed=clock.getElapsedTime();  
      renderer.render(scene,camera);
      const delta = clock.getDelta();
      if(modelRef.current){
        // modelRef.current.rotation.y+=0.01;
        modelRef.current.rotation.x+=0.01;
        // modelRef.current.position.x=Math.sin(elapsed);
      }
    }
    animate()


    return () => {
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
    ></canvas>
  );
}
