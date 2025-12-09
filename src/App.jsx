import React, { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'

const App = () => {

  let [showContent, setShowContent] = useState(false)

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.easeInOut",
      transformOrigin: "50% 50%"
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "expo.inOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          const svg = document.querySelector(".svg");
          if (svg) {
            svg.remove();
            setShowContent(true);
            this.kill();
          }
        }
      }

    })
  })


  useGSAP(() => {

    if (!showContent) return;

    gsap.to(".main-inner ", {
      rotate: 0,
      scale: 1,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    })

    gsap.to(".sky", {
      rotate: 0,
      scale: 1.3,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    })

    gsap.to(".bg", {
      rotate: 0,
      scale: 1.1,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    })

    gsap.to(".character", {
      rotate: 0,
      scale: 1.3,
      bottom: "-20%",
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    })
    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagediv .text", {
        x: `${xMove * 0.4}%`,
      })

      gsap.to(".imagediv .sky", {
        x: `${xMove}`,
      })

      gsap.to(".imagediv .bg", {
        x: `${xMove * 3}`,
      })

      console.log(xMove)

    })
  }, [showContent])


  return (
    <>

      <div className="svg flex items-center justify-center fixed top-0 left-0 z-100 w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showContent && (

        <div className='main w-full overflow-hidden '>
          <div className='main-inner rotate-[-10deg] scale-[1.7]'>


            <div className="landing w-full h-screen bg-black relative overflow-hidden">
              <div className="navbar w-full py-10 px-10 absolute z-40">
                <div className="logo flex items-center gap-[15px]">
                  <div className="lines flex flex-col gap-2">
                    <div className="w-12 h-1 bg-white"></div>
                    <div className="w-8 h-1 bg-white"></div>
                    <div className="w-6 h-1 bg-white"></div>

                  </div>
                  <h1 className='text-4xl text-white -mt-2'>Rockstar</h1>
                </div>

              </div>
              <div className="imagediv relative w-full h-screen overflow-hidden">
                <img className='w-full sky scale-[1.4] rotate-[-15deg] absolute top-0 right-0 h-full object-fit' src="./sky.png" alt="" />
                <img className='w-full bg scale-[1.8] rotate-[-5deg] absolute top-0 right-0 h-full object-fit' src="./bg.png" alt="" />
                <div className="text absolute text-white top-0 left-1/2 -translate-x-1/2 leading-[140px]">
                  <h1 className='text-[8rem] -ml-20'>Grand</h1>
                  <h1 className='text-[8rem] ml-20'>Theft</h1>
                  <h1 className='text-[8rem] -ml-20'>auto</h1>
                </div>
                <img className='character w-[400px] absolute -bottom-[150%] left-1/2 -translate-x-1/2 scale-[2.5] rotate-[-25deg]' src="./girlbg.png" alt="" />

              </div>

              <div className="w-full bottom-0 py-10 px-10 absolute z-40 bg-linear-to-t from-black to-transparent">
              </div>
            </div>

            <div className="w-full h-screen bg-black flex items-center">
              <div className="second-section w-full flex h-80 text-white items-center ">
                <div className="second-section-left w-1/2 relative">
                  <img src="./imag.png" alt="" className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
                </div>
                <div className="second-section-right w-1/2">
                  <h1 className='text-8xl'>Still Running,</h1>
                  <h1 className='text-8xl'>Not Hunting</h1>
                  <div className='mt-10 w-[80%]'>
                    <p className='text-xl para-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ipsa deserunt, natus doloribus, voluptates maiores laborum culpa ut provident accusantium impedit.</p>
                    <p className='text-xl para-text mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sit fuga omnis delectus rem!</p>
                    <button className='bg-yellow-400 text-black py-3 px-4 text-xl mt-6 '>Download Now</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}


    </>

  )
}

export default App
