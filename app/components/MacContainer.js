import { useGLTF, useScroll , useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import React, { useEffect, useRef, useState } from 'react'
import { degToRad } from 'three/src/math/MathUtils'

const MacContainer = () => {
    const [scale, setScale] = useState(1)
    const mac = useGLTF('./models/mac.glb')
    const texture = useTexture('./textures/red.jpg')
    const meshes = {}

    useEffect(() => {
        if(window.innerWidth < 768){
            setScale(0.5)
        }else{
            setScale(1)
        }
      }, [])
      

    mac.scene.traverse((child) => {
            meshes[child.name] = child
    }) 
    meshes.screen.rotation.x = degToRad(180)
    meshes.matte.material.map = texture
    meshes.matte.material.emissiveIntensity = 0
    meshes.matte.material.roughness = 1
    meshes.matte.material.metalness = 0
    const scroll = useScroll()
    useFrame(() => { 
         meshes.screen.rotation.x = degToRad( 180 - scroll.offset * 90)
    })
    
  return (
    <primitive scale={scale} position={[0, -8, 0]} object={mac.scene} />
  )
}

export default MacContainer
