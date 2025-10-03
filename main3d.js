import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


document.addEventListener("DOMContentLoaded", main);


function main() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // sky blue

    // 1.1 3D Object : Mesh (Model Matrix)
    const boxForm = new THREE.BoxGeometry(6, 6, 6);

    //const colorMat = new THREE.MeshBasicMaterial();
    const colorMat = new THREE.MeshStandardMaterial();
    colorMat.color = new THREE.Color(0xffff00);
    const cubeMesh = new THREE.Mesh(boxForm, colorMat);
    cubeMesh.position.set(15, 2, 15);
    cubeMesh.castShadow = true;
    cubeMesh.receiveShadow = true;
    scene.add(cubeMesh);
    const planeForm = new THREE.PlaneGeometry(60, 60);
    const whiteMat = new THREE.MeshStandardMaterial();
    whiteMat.color = new THREE.Color(0, 0.4, 0 );
    const plane = new THREE.Mesh(planeForm, whiteMat);
    plane.rotateOnAxis(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
    plane.castShadow = true;
    plane.receiveShadow = true
    scene.add(plane);

    
    // สร้างสามเหลี่ยม 3D
    const triangleGeometry = new THREE.ConeGeometry(5, 5, 4); // ฐานกว้าง 2, สูง 3, และ 3 ด้าน
    const triangleMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff }); // สีเหลืองทอง
    const triangleMesh = new THREE.Mesh(triangleGeometry, triangleMaterial);
    triangleMesh.position.set(15, 7, 15); // ตั้งค่าตำแหน่งสามเหลี่ยม
    triangleMesh.castShadow = true;
    triangleMesh.rotateY(Math.PI / 4);
    scene.add(triangleMesh);


    // สร้างพระอาทิตย์
    const sunGeometry = new THREE.SphereGeometry(5, 32, 32); // ขนาดพระอาทิตย์
    const sunMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 }); // สีเหลือง
    const sunMesh = new THREE.Mesh(sunGeometry, sunMaterial);
    sunMesh.position.set(15, 22, -15); // ตั้งตำแหน่งของพระอาทิตย์
    scene.add(sunMesh); // เพิ่มพระอาทิตย์ในฉาก

    // --- Cloud (group of spheres)
    function makeCloud(x, y, z) {
        const mat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const c1 = new THREE.Mesh(new THREE.SphereGeometry(3, 16, 16), mat);
        const c2 = new THREE.Mesh(new THREE.SphereGeometry(2.5, 16, 16), mat);
        const c3 = new THREE.Mesh(new THREE.SphereGeometry(2.5, 16, 16), mat);
        c1.position.set(x, y, z);
        c2.position.set(x + 3, y, z - 1);
        c3.position.set(x - 3, y, z - 1);
        scene.add(c1, c2, c3);
    }
    makeCloud(16, 20, -10);
    makeCloud(-10, 25, -10);
    makeCloud(2, 32, -12);


    // Mountain
    const mout1 = new THREE.SphereGeometry( 21, 32, 16, 0, 3.15 );
    const colormout1 = new THREE.MeshStandardMaterial();
    colormout1.color = new THREE.Color(0x216123);
    const mountain1 = new THREE.Mesh( mout1, colormout1 );
    mountain1.position.set(-14, 0, -15);
    mountain1.rotation.x = Math.PI * 1.5;
    mountain1.castShadow = true;
    mountain1.receiveShadow = true;
    scene.add( mountain1 );


    const mout2 = new THREE.SphereGeometry( 16, 32, 16, 0, 3.15 );
    const colormout2 = new THREE.MeshStandardMaterial();
    colormout2.color = new THREE.Color(0x216123);
    const mountain2 = new THREE.Mesh( mout2, colormout2 );
    mountain2.position.set(14, 0, -15);
    mountain2.rotation.x = Math.PI * 1.5;
    mountain2.castShadow = true;
    mountain2.receiveShadow = true;
    scene.add( mountain2 );
   
    
    // --- Trees
    function makeTree(x, z) {
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.6, 1, 7),
            new THREE.MeshStandardMaterial({ color: 0x654321 })
        );
        trunk.position.set(x, 3.5, z);
        trunk.castShadow = true;
        scene.add(trunk);

        const leaves = new THREE.Mesh(
            new THREE.SphereGeometry(3, 40, 20),
            new THREE.MeshStandardMaterial({ color: 0x2e8b57 })
        );
        leaves.position.set(x, 7, z);
        leaves.castShadow = true;
        scene.add(leaves);
    }
    makeTree(5, 10);
    makeTree(-10, 16);


     // river
     const riv = new THREE.PlaneGeometry( 60, 10 );
     const colorriv = new THREE.MeshStandardMaterial();
     colorriv.color = new THREE.Color(0x325DE7);
     const river = new THREE.Mesh( riv, colorriv );
     river.rotateOnAxis(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
     river.position.set(0, 0.02, 30);
     river.castShadow = true;
     river.receiveShadow = true;
    // river.rotateY(-Math.PI / 10);
     scene.add( river );

    //ประตู
     const doo = new THREE.PlaneGeometry( 1.5, 2 );
    const colordoo = new THREE.MeshStandardMaterial();
    colordoo.color = new THREE.Color(0x00ff00);
    const door = new THREE.Mesh( doo, colordoo );
    door.rotateOnAxis(new THREE.Vector3(0, 0, 0), -Math.PI / 10);
    door.position.set(15, 1, 18.1);
    door.castShadow = true;
    door.receiveShadow = true;
    scene.add( door );


    const win1 = new THREE.PlaneGeometry( 1.2, 1.2 );
    const colorwin1 = new THREE.MeshStandardMaterial();
    colorwin1.color = new THREE.Color(0xff0000);
    const window1 = new THREE.Mesh( win1, colorwin1 );
    window1.rotateOnAxis(new THREE.Vector3(0, 0, 0), -Math.PI / 10);
    window1.position.set(13, 2.5, 18.1);
    window1.castShadow = true;
    window1.receiveShadow = true;
    scene.add( window1 );


    const win2 = new THREE.PlaneGeometry( 1.2, 1.2 );
    const colorwin2 = new THREE.MeshStandardMaterial();
    colorwin2.color = new THREE.Color(0xff0000);
    const window2 = new THREE.Mesh( win2, colorwin2 );
    window2.rotateOnAxis(new THREE.Vector3(0, 0, 0), -Math.PI / 10);
    window2.position.set(17, 2.5, 18.1);
    window2.castShadow = true;
    window2.receiveShadow = true;
    scene.add( window2 );




    // 1.2 3D Object : Light (Model Matrix)
    // ambient light
    const ambientLight = new THREE.AmbientLight();
    ambientLight.color = new THREE.Color(0.4, 0.4, 0.4);
    scene.add(ambientLight);
    // light
    const pointLight = new THREE.PointLight(
        new THREE.Color(2, 2, 2), // สีของแสง
        1000, // ความสว่างหรือความเข้มของแสง
        15000 // ระยะทางที่แสงส่องไปได้ก่อนจะหมดพลังงาน
    );
    pointLight.position.set(20, 50, 15);
    pointLight.castShadow = true;
    scene.add(pointLight);


    // 2. Camera : (View & Projection Matrix)
    const camera = new THREE.PerspectiveCamera(
        100, // Field of View
        window.innerWidth / window.innerHeight, // width:height
        0.01, // Near
        1000 // Far
    );
    camera.position.set(0, 5, 5);
    camera.lookAt(new THREE.Vector3(0, 0, 0));


    // 3. Renderer : (Rasterization: 3D => 2D, Frame)
    const renderer = new THREE.WebGLRenderer();
    renderer.shadowMap.enabled = true;
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    function drawFrame() {
        renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(drawFrame);


    new OrbitControls(camera, renderer.domElement);
}  