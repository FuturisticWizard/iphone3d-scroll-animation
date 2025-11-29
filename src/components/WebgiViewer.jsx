import React, { useRef, useState, forwardRef, useImperativeHandle, useCallback, useEffect } from 'react';

import {
    ViewerApp,
    AssetManagerPlugin,
    GBufferPlugin,
    ProgressivePlugin,
    CanvasSnipperPlugin,
    TonemapPlugin,
    SSRPlugin,
    SSAOPlugin,
    GammaCorrectionPlugin,
    addBasePlugins,
    mobileAndTabletCheck,
    BloomPlugin,
    TextureLoader,
    Camera,
} from "webgi";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollAnimation } from '../lib/scroll-animation';


gsap.registerPlugin(ScrollTrigger);
export default function WebgiViewer() {
    const canvasRef = useRef(null);
    const memorizedScrollAnimation = useCallback(
      (position, target, onUpdate) => {
        if(position && target && onUpdate){
            scrollAnimation(position, target, onUpdate);
        }
      },[]);
    
    const setupViewer = useCallback(async () =>  {

            const viewer = new ViewerApp({
                canvas: canvasRef.current,
            })
        
            viewer.renderer.renderScale = Math.min(window.devicePixelRatio, 2)
            await viewer.addPlugin(GBufferPlugin)
            await viewer.addPlugin(new ProgressivePlugin(32))
            await viewer.addPlugin(new TonemapPlugin(true))
            await viewer.addPlugin(GammaCorrectionPlugin)
            await viewer.addPlugin(SSRPlugin)
            await viewer.addPlugin(SSAOPlugin)
            await viewer.addPlugin(BloomPlugin)
            // Refresh the rendering pipeline after adding plugins
            viewer.renderer.refreshPipeline();
        
            // Get AssetManagerPlugin (should be included in addBasePlugins)
            const manager = viewer.getPlugin(AssetManagerPlugin) || await viewer.addPlugin(AssetManagerPlugin);

            const camera = viewer.scene.activeCamera;

            const position = camera.position;
            const target = camera.target;
        
            // Import and add a GLB file. In Vite, public files are accessed with / not ./
            await manager.addFromPath("scene-black.glb");

            // const root = viewer.scene.modelRoot;
            // if (root) {
            //   root.traverse((obj) => {
            //     const m = obj.material;
            //     if (!m) return;
        
            //     const setEncoding = (tex, encoding) => {
            //       if (tex && tex.encoding === undefined) {
            //         tex.encoding = encoding;
            //       }
            //     };
        
            //     // sRGB for color-like textures
            //     setEncoding(m.map, THREE.sRGBEncoding);
            //     setEncoding(m.emissiveMap, THREE.sRGBEncoding);
        
            //     // Linear for data textures
            //     setEncoding(m.aoMap, THREE.LinearEncoding);
            //     setEncoding(m.normalMap, THREE.LinearEncoding);
            //     setEncoding(m.roughnessMap, THREE.LinearEncoding);
            //     setEncoding(m.metalnessMap, THREE.LinearEncoding);
            //   });
            // }
        

            viewer.getPlugin(TonemapPlugin).config.clipBackground = true;
            viewer.scene.activeCamera.setCameraOptions({ controlsEnabled: false});

            window.scrollTo(0, 0);
        

            let needsUpdate = true;
            const onUpdate = () => {
                needsUpdate = true;
                viewer.setDirty();
            }
            
            viewer.addEventListener("preFrame", ()=> {
                if(needsUpdate){
                    camera.positionTargetUpdated(true);
                    needsUpdate = false;
                }
            });
            
            memorizedScrollAnimation(position, target, onUpdate);
            
            // console.log("Model loaded:", assets);
    }, []);

    useEffect(() => {
      setupViewer();
    }, []);
    

    return (
        <div id="webgi-canvas-container" className="webgi-canvas-container">
            <canvas id="webgi-canvas" ref={canvasRef} />
        </div>
    );
}
