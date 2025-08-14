import { Koulen } from "next/font/google";
const koulen = Koulen({
  weight: "400",
  subsets: ["latin", "khmer"],
  display: "swap",
});
export default function Home() {
  return (
    <div className="home_wrapper ">
      <div className="flex p-4 justify-between mt-5 border-t border-b border-solid border-[#b6b6b5] pt-2 pb-2 mx-15">
        <img src="/assets/img/Group8.png" width={33} height={33} alt="Group8" />
        <img src="/assets/img/Group8.png" width={33} height={33} alt="Group8" />
      </div>
      <div>
        <div className="flex justify-between items-center flex-row w-full px-15">
          <div className="w-[12px] h-[12px] bg-[#BEF907] inline-block"></div>
          <div className="flex justify-center items-center mt-10 flex-col">
            <img src="/assets/img/Group88.png" alt="top" width={1050} height={190} />
            <div className="w-[1000px] h-[25px] text-[18px]">Enable every developer to participate safely, efficiently, and fairly in Web3 project development and benefit from it</div>
          </div>
          <div className="w-[12px] h-[12px] bg-[#BEF907] inline-block"></div>
        </div>
        <div className="flex justify-center items-center mt-10 flex-col relative mt-20">
          <img src="/assets/img/Layer_1.png" alt="Layer_1" width={1500} height={930} className="absolute top-[-200px] z-[-1] opacity-80" />
          <div className="flex flex-row items-center justify-around w-full">
            <div className="flex flex-col gap-8">
              <img src="/assets/img/Group 101.png" width={260} height={50} alt="" className="ml-15" />
              <img src="/assets/img/Group 102.png" width={260} height={50} alt="" />
              <img src="/assets/img/Group 103.png" width={260} height={50} alt="" className="ml-15" />
            </div>
            <img src="/assets/img/Group139.png" width={450} height={350} alt="Group139" />
            <div className="flex flex-col gap-8 relative">
              <img src="/assets/img/Group 101 (1).png" width={260} height={50} alt="" />
              <img src="/assets/img/Group 102 (1).png" width={260} height={50} alt="" className="ml-15" />
              <img src="/assets/img/Group 103 (1).png" width={260} height={50} alt="" />
            </div>
          </div>
          <button className="mt-15 bg-[#bef907] w-[290px] h-[50px] font-bold rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px]">Launch App</button>
        </div>
      </div>
      <div className="relative mt-10 flex justify-center items-center flex-col">
        <img src="/assets/img/Group 233.png" className="w-full h-full" alt="Group233" />
        <div className={`${koulen.className} text-[80px] absolute text-[#e4e4e4]`}>partners</div>
        <img src="/assets/img/Group 10.png" className="w-full absolute bottom-15 h-[150px]" alt="Group10" />
      </div>
      <div>
        <div className="flex flex-row items-center px-15">
          <img src="/assets/img/Group 19.png" width={36} height={36} alt="Group19" className="mt-[-60px]" />
          <div className="ml-2">
            <div className={`${koulen.className} text-[80px] `}>what is meta land</div>
            <div className="text-[16px] w-[817px] text-[#9E9E9E]">Explore Metaland: Your Launchpad to the Web3 Revolution. Dive into a thriving community where collaboration fuels innovation and collective growth.</div>
          </div>
        </div>
        <div className="m-20 flex flex-row justify-between items-center">
          <div className="h-[610px] w-[360px] px-8 py-5 bg-[#bef907] relative border-solid border-[#9E9E9E] border-[1px]">
            <div className="w-full h-full bg-black absolute top-2 left-2 z-[-1]"></div>
            <img src="/assets/img/Group 234.png" alt="Group234" />
            <div className="h-1 w-[100%]"></div>
            <div className="text-base mt-5">A New Wave of Opportunity</div>
            <div className={`${koulen.className} text-4xl`}>Net-Chain Economy</div>
            <div className="text-base mt-5 text-[#9E9E9E]">This idea is all about using the power of the internet and blockchain technology to figure out ways to help people discover new work opportunities and enhancing the value of the work they do within the economy.Generate much higher efficient collaboration power through linking distributed labors and fragmented productivity to build. It is born from the DAO concept, but goes beyond it.</div>
            <img src="/assets/img/Layer_2.png" alt="Layer_2" className="absolute bottom-15 right-10" />
          </div>
          <div className="h-[610px] w-[360px] px-8 py-5 bg-white relative border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 234.png" alt="Group234" />
            <div className="h-1 w-[100%]"></div>
            <img src="/assets/img/Layer_3.png" alt="Layer_3" className="my-10" />
            <div className="text-base mt-5">A new decentralized organization</div>
            <div className={`${koulen.className} text-4xl`}>DCO</div>
            <div className="text-base mt-5 text-[#9E9E9E]">Generate much higher efficient collaboration power through linking distributed labors and fragmented productivity to build. It born from DAO, but beyond DAO</div>
          </div>
          <div className="h-[610px] w-[360px] px-8 py-5 bg-white relative border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 234.png" alt="Group234" />
            <div className="h-1 w-[100%]"></div>
            <div className="text-base mt-5">A new startup and innovation paradigm</div>
            <div className={`${koulen.className} text-4xl`}>Metaland</div>
            <div className="text-base mt-5 text-[#9E9E9E]">The new startup paradigm which is formed by bounty, decentralized Crowdfunding, on-chain governance and other dApps that help everyone to launch and manage their startup without limitations</div>
            <img src="/assets/img/Layer_4.png" alt="Layer_4" className="absolute bottom-15 right-10" />
          </div>
          <div className="h-[610px] w-[360px] px-8 py-5 bg-white relative border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 234.png" alt="Group234" />
            <div className="h-1 w-[100%]"></div>
            <img src="/assets/img/Layer_5.png" alt="Layer_5" className="my-10" />
            <div className="text-base mt-5">A new group of workers</div>
            <div className={`${koulen.className} text-4xl`}>Buidler</div>
            <div className="text-base mt-5 text-[#9E9E9E]">They are individuals like freelancers, remote workers, and gig workers who desire the freedom to live and work on their own terms. Take control and earn from posted job opportunities</div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex flex-col items-center mt-40">
          <img src="/assets/img/Group 40.png" alt="Group40" width={1080} height={100} />
          <div className="text-base text-[#9E9E9E] mb-20">Connect ideas, talents and funding for Startups</div>
          <img src="/assets/img/Group 142.png" alt="Group142" width={805} height={485} />
        </div>
      </div>
      <div className="mx-15 my-40">
        <div className="flex flex-row justify-between items-center">
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <div className="w-full h-full bg-[#bef907] absolute top-2 left-2 z-[-1] border-solid border-[#9E9E9E] border-[1px]"></div>
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-31.png" alt="Icons_tech-31" width={180} height={180} className="absolute right-5 top-[-40px]" />
            <div className={`${koulen.className} text-5xl`}>01</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 19.png" alt="Frame19" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-3">Anyone with skills can build or contribute to a startup in the 0-1 stage for earning early rewards.</div>
            </div>
          </div>
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-02 1.png" alt="Icons_tech-02 1" width={140} height={140} className="absolute right-15 top-[-40px]" />
            <div className={`${koulen.className} text-5xl`}>02</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 20.png" alt="Frame20" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-3">Startup, as the core production unit of economy, can be refactored to drive a new economy growth.</div>
            </div>
          </div>
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-21.png" alt="Icons_tech-21" width={192} height={192} className="absolute right-5 top-[-40px]" />
            <div className={`${koulen.className} text-5xl`}>01</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 21.png" alt="Frame21" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-2">Fundraising, any projects can raise funding through creating launchpad with bidirectional presale pool for building.</div>
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-center mt-20">
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-32.png" alt="Icons_tech-32" width={180} height={180} className="absolute right-10 top-[-40px]" />
            <div className={`${koulen.className} text-5xl`}>04</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 22.png" alt="Frame22" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-3">Anyone with an idea or proposition can launch their own startup with a click of a button and expand their horizons around the world.</div>
            </div>
          </div>
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-23.png" alt="Icons_tech-23" width={160} height={160} className="absolute right-10 top-[-40px]" />
            <div className={`${koulen.className} text-5xl`}>05</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 23.png" alt="Frame23" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-3">Anyone, no matter what country they are from, can find opportunities to work remotely and be rewarded for their work and skills.</div>
            </div>
          </div>
          <div className="relative bg-white w-[505px] h-[265px] p-8 border border-solid border-[#9E9E9E] border-[1px]">
            <img src="/assets/img/Group 145.png" alt="Group145" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[465px] h-[245px]" />
            <img src="/assets/img/Icons_tech-13.png" alt="Icons_tech-13" width={192} height={192} className="absolute right-5 top-[-60px]" />
            <div className={`${koulen.className} text-5xl`}>06</div>
            <div className="absolute bottom-10">
              <img src="/assets/img/Frame 24.png" alt="Frame24" width={300} height={40} />
              <div className="text-base text-[#9E9E9E] pr-4">Anyone holding capital can be an angel investor in building the next big thing without minimum investment threshold.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-40">
        <div className="bg-black w-full h-full p-30">
          <div className="flex flex-row justify-between w-full">
            <div className="text-[#9E9E9E] text-ms">Shift Your Role Liberally</div>
            <img src="/assets/img/Group 196.png" width={1030} height={192} alt="Group196" />
          </div>
          <div className="h-[1px] w-full bg-[#565656] my-15"></div>
          <div className="flex flex-row justify-between w-full">
            <img src="/assets/img/Group 69.png" width={390} height={170} alt="Group69" />
            <img src="/assets/img/Group 70.png" width={390} height={170} alt="Group70" />
          </div>
          <div className="h-[1px] w-full bg-[#565656] my-15"></div>
          <div className="flex flex-row justify-between w-full relative">
            <img src="/assets/img/Group 71.png" width={390} height={170} alt="Group71" />
            <img src="/assets/img/Layer_6.png" width={220} height={305} alt="Layer_6" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            <img src="/assets/img/Group 72.png" width={390} height={170} alt="Group72" />
          </div>
          <div className="h-[1px] w-full bg-[#565656] my-15"></div>
          <div className="flex flex-row justify-between w-full">
            <img src="/assets/img/Group 73.png" width={390} height={170} alt="Group73" />
            <img src="/assets/img/Group 74.png" width={390} height={170} alt="Group74" />
          </div>

          <div className="h-[1px] w-full bg-[#565656] my-15"></div>
          <img src="/assets/img/Group 197.png" width={310} height={100} alt="Group197" className="mt-50" />

        </div>
      </div>

      <div className="relative flex flex-col justify-center items-center mt-40 h-250">
        <img src="/assets/img/Group 207.png" width={415} height={100} alt="Group207" />
        <div className="flex flex-row mt-10 ml-20 gap-20 justify-between items-center p-10">
          <div className="flex-1 flex justify-center items-center ">
            <img src="/assets/img/Group 50.png" alt="Group250" className="max-w-full max-h-full w-auto h-auto object-contain" />
          </div>
          <div className="flex-2 flex justify-center items-center">
            <img src="/assets/img/Frame 13.png" alt="Frame13" className="max-w-full max-h-full w-auto h-auto object-contain" />
          </div>
        </div>
      </div>

      <div className="relative mt-40 w-full flex justify-center items-center h-150">
        <img src="/assets/img/Group 148.png" alt="Group148" className="z-[-1] absolute w-full h-full" />
        <img src="/assets/img/Icons_tech-10.png" alt="Icons_tech-10" className="absolute left-5 top-0" />
        <img src="/assets/img/Icons_tech-01.png" alt="Icons_tech-01" className="absolute right-0 bottom-2" />
        <img src="/assets/img/Group 209.png" alt="Group209" className="absolute left-1/2 transform -translate-x-1/2 top-[-50px]" />
        <div className="flex flex-col justify-center items-center w-[800px] h-full pt-60 text-center">
          <div className={`${koulen.className} text-7xl`}>Contact Us</div>
          <div className="text-base text-[#9E9E9E] mt-10">Place auxiliary copy here，Place auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy here</div>
          <button className="mt-15 bg-black text-white w-[290px] h-[50px] font-bold rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px]">Contact Now</button>
        </div>
      </div>

      <div className="mt-50">
        <img src="/assets/img/Group 237.png" alt="Group237" />
        <div className="h-[1px] bg-black w-[100%]"></div>
        <div className="flex flex-row justify-between  p-20">
          <div className="flex-2 flex justify-center items-center ">
          <img src="/assets/img/Mask group.png" alt="Maskgroup" />
          </div>
          <div className="flex-1 flex justify-between text-[#9E9E9E]">
            <div className="flex flex-col justify-start gap-8">
              <div className="text-black">Project</div>
              <div>link name</div>
              <div>link name</div>
            </div>
            <div className="flex flex-col justify-start gap-8">
              <div className="text-black">Launchpad</div>
              <div>link name</div>
              <div>link name</div>
              <div>link name</div>
            </div>
            <div className="flex flex-col justify-start gap-8">
              <div className="text-black">Bounties</div>
              <div>link name</div>
              <div>link name</div>
              <div>link name</div>
            </div>
            <div className="flex flex-col justify-start gap-8">
              <div className="text-black">Governanc</div>
              <div>link name</div>
              <div>link name</div>
              <div>link name</div>
              <div>link name</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
