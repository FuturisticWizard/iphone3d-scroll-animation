import React, { useRef, useState, forwardRef, useImperativeHandle, useCallback, useEffect } from 'react';

import {
    ViewerApp,
    AssetManagerPlugin,
    GBufferPlugin,
    ProgressivePlugin,
    TonemapPlugin,
    SSRPlugin,
    SSAOPlugin,
    GammaCorrectionPlugin,
    mobileAndTabletCheck,
    BloomPlugin,
    TextureLoader,
} from "webgi";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollAnimation } from '../lib/scroll-animation';

gsap.registerPlugin(ScrollTrigger);

export default function WebgiViewer() {
    const canvasRef = useRef(null);
    const cleanupRef = useRef(null);



    const memorizedScrollAnimation = useCallback(
      ( 
        position,
        target,
        onUpdate) => {
            if(position && target && onUpdate){
                scrollAnimation(position, target, onUpdate);
            }
            
      }, []);
    

    const setupViewer = useCallback(async () =>  {
        if (!canvasRef.current) return;

            // Initialize the viewer
            const viewer = new ViewerApp({
                canvas: canvasRef.current,
            })
             // Get AssetManagerPlugin (should be included in addBasePlugins)
            const manager = viewer.getPlugin(AssetManagerPlugin) || await viewer.addPlugin(AssetManagerPlugin);
        
            viewer.renderer.renderScale = Math.min(window.devicePixelRatio, 2);

            const camera = viewer.scene.activeCamera;
            const position = camera.position;
            const target = camera.target;


            await viewer.addPlugin(GBufferPlugin)
            await viewer.addPlugin(new ProgressivePlugin(32))
            await viewer.addPlugin(new TonemapPlugin(true))
            await viewer.addPlugin(GammaCorrectionPlugin)
            await viewer.addPlugin(SSRPlugin)
            await viewer.addPlugin(SSAOPlugin)
            await viewer.addPlugin(BloomPlugin)
            // Refresh the rendering pipeline after adding plugins
            viewer.renderer.refreshPipeline();

            // Import and add a GLB file. In Vite, public files are accessed with / not ./
            await manager.addFromPath("/scene-black.glb");

            viewer.getPlugin(TonemapPlugin).config.clipBackground = true;
            
            // Disable camera controls after model is loaded
            try {
                if (viewer.scene.active && viewer.scene.active.setCameraOptions) {
                    viewer.scene.active.setCameraOptions({ controlsEnabled: false });
                }
            } catch (e) {
                console.warn("Could not disable camera controls:", e);
            }

            // Find the phone model in the scene (usually the root object or first child)
            // let phoneModel = null;
            // const sceneObjects = viewer.scene.modelRoot.children;
            // if (sceneObjects.length > 0) {
            //     // Try to find the phone model (usually the main mesh or group)
            //     phoneModel = sceneObjects.find(obj => obj.type === 'Group' || obj.type === 'Mesh') || sceneObjects[0];
            // }

            window.scrollTo(0,0);
            let needsUpdate = true;
            const onUpdate = () => {
                // GSAP updates position/target directly, we'll smooth it in preFrame
                // lastScrollTime = Date.now();
                needsUpdate = true;
                viewer.setDirty();
            }
            // Smooth interpolation for camera position to prevent jitter
            // const smoothPosition = { x: position.x, y: position.y, z: position.z };
            // const smoothTarget = { x: target.x, y: target.y, z: target.z };
            // const lerpFactor = 0.15; // Smooth interpolation factor (0.1 = very smooth, 0.5 = less smooth)
            
            // Auto-rotation state
            // let isScrolling = false;
            // let lastScrollTime = Date.now();
            // const scrollTimeout = 500; // Start rotation after 500ms of no scrolling
            // let autoRotationSpeed = 0.005; // Rotation speed (adjust for faster/slower rotation)
            
            // Track scroll activity
            // let scrollCheckInterval = setInterval(() => {
            //     const timeSinceLastScroll = Date.now() - lastScrollTime;
            //     isScrolling = timeSinceLastScroll < scrollTimeout;
            // }, 100);


            viewer.addEventListener("preFrame", ()=> {
                // // Smooth interpolation to prevent jitter during mouse scroll
                // const dx = position.x - smoothPosition.x;
                // const dy = position.y - smoothPosition.y;
                // const dz = position.z - smoothPosition.z;
                
                // smoothPosition.x += dx * lerpFactor;
                // smoothPosition.y += dy * lerpFactor;
                // smoothPosition.z += dz * lerpFactor;
                
                // const tdx = target.x - smoothTarget.x;
                // const tdy = target.y - smoothTarget.y;
                // const tdz = target.z - smoothTarget.z;
                
                // smoothTarget.x += tdx * lerpFactor;
                // smoothTarget.y += tdy * lerpFactor;
                // smoothTarget.z += tdz * lerpFactor;
                
                // // Apply smoothed values to camera
                // camera.position.set(smoothPosition.x, smoothPosition.y, smoothPosition.z);
                // camera.target.set(smoothTarget.x, smoothTarget.y, smoothTarget.z);
                // camera.positionTargetUpdated(true);
                
                // // Auto-rotate phone when not scrolling
                // if (phoneModel && !isScrolling) {
                //     phoneModel.rotation.y += autoRotationSpeed;
                //     viewer.setDirty();
                // }
                if(needsUpdate){
                    camera.positionTargetUpdated(true);
                    needsUpdate = false;
                }

                
            });
            
            // Listen for scroll events
            // let scrollListener = () => {
            //     lastScrollTime = Date.now();
            // };
            // window.addEventListener('scroll', scrollListener, { passive: true });
            // window.addEventListener('wheel', scrollListener, { passive: true });
            
            memorizedScrollAnimation(position, target, onUpdate);
            
            // Store cleanup function
            // cleanupRef.current = () => {
            //     clearInterval(scrollCheckInterval);
            //     window.removeEventListener('scroll', scrollListener);
            //     window.removeEventListener('wheel', scrollListener);
            // };

            // console.log("Model loaded:", assets);
    }, []);

    useEffect(() => {
      setupViewer();
      
      // Cleanup on unmount
    //   return () => {
        // if (cleanupRef.current) {
        //   cleanupRef.current();
        // }
      //};
    }, []);
    

    return (
        <div id="webgi-canvas-container" className="webgi-canvas-container">
            <canvas id="webgi-canvas" ref={canvasRef} />
        </div>
    );
}
