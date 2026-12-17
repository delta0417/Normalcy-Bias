import { SiteImage, useVariant } from "../shared";
import { useActiveBreakpoint } from "./breakpoint";
import "./styles.css";

const assets = `${import.meta.env.BASE_URL}assets/`;
const imgObject61 = `${assets}582434a20b809cc3ada31195db7738a4d19f3cf0.png`;
const imgObject51 = `${assets}b4496862e610474bbac13511ff6e5194a8eabf40.png`;
const imgObject31 = `${assets}ef3e7fb66c22dc57470cc72a30ebc5c1fa3e5820.png`;
const imgObject41 = `${assets}c0d61cea4a072ede472703727cc47579e124fad8.png`;
const imgImg11 = `${assets}fe2cf71a4e2436499319fd344a1cfd962e936cc5.png`;
const imgObject11 = `${assets}491979473eb29ce554499e824dd5cf2f2c0b8026.png`;
const imgObject21 = `${assets}248f8c49ed4af0bd1765a4e0e610cc399f5aaf9d.png`;

type Component5Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component5({ className, prop1 }: Component5Props) {
  const [revealed, interaction] = useVariant();
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="Stay connected" data-scene="Component5" data-instance-id="2011:899" data-revealed={is2} className={className || "h-[891px] relative w-[1714px]"} data-node-id={is2 ? "2011:722" : "2011:720"}>
      <div className={`absolute aspect-[331/330] left-[64.7%] right-[15.99%] ${is2 ? "bottom-[561px]" : "bottom-[551px] opacity-0"}`} data-name="object6 1" data-node-id={is2 ? "2011:723" : "2011:673"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject61} alt="Two translucent red squares" />
      </div>
      <div className={`[word-break:break-word] absolute content-stretch flex flex-col font-["Inter:Regular",sans-serif] font-normal gap-[20px] items-start not-italic text-[24px] ${is2 ? "inset-[70.48%_77.01%_17.51%_0]" : "inset-[71.6%_77.01%_16.39%_0] opacity-0"}`} data-node-id={is2 ? "2011:724" : "2011:674"}>
        <div className="leading-[0] relative shrink-0 text-[#b2b2b2] w-full" data-node-id={is2 ? "2011:725" : "2011:675"}>
          <p className="leading-[normal] mb-0">STAY CONNECTED.</p>
          <p className="leading-[normal]">FOLLOW THE SIGNS.</p>
        </div>
        <p className="leading-[normal] relative shrink-0 text-white w-full" data-node-id={is2 ? "2011:726" : "2011:676"}>
          @normalcy_bias
        </p>
      </div>
      <div className={`[word-break:break-word] absolute content-stretch flex flex-col font-["Inter:Regular",sans-serif] font-normal gap-[15px] items-end justify-center leading-[normal] not-italic text-[32px] text-right ${is2 ? "inset-[19.53%_0_70.03%_77.01%]" : "inset-[20.65%_0_68.91%_77.01%] opacity-0"}`} data-node-id={is2 ? "2011:727" : "2011:677"}>
        <p className="relative shrink-0 text-[#dc2020] w-[437px]" data-node-id={is2 ? "2011:728" : "2011:678"}>
          See Beyond
        </p>
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 text-white underline w-[437px]" data-node-id={is2 ? "2011:729" : "2011:679"}>
          See What You’ve Missed ↗
        </p>
      </div>
      <div className={`[word-break:break-word] absolute content-stretch flex flex-col font-["Inter:Regular",sans-serif] font-normal gap-[15px] items-end justify-center leading-[normal] not-italic text-[32px] text-right ${is2 ? "inset-[38.27%_0_51.29%_77.01%]" : "inset-[39.39%_0_50.17%_77.01%] opacity-0"}`} data-node-id={is2 ? "2011:730" : "2011:680"}>
        <p className="relative shrink-0 text-[#dc2020] w-[490px]" data-node-id={is2 ? "2011:731" : "2011:681"}>
          Listen Beyond
        </p>
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 text-white underline w-[490px]" data-node-id={is2 ? "2011:732" : "2011:682"}>
          Special Lectures Reservation↗
        </p>
      </div>
      <div className={`[word-break:break-word] absolute content-stretch flex flex-col font-["Inter:Regular",sans-serif] font-normal gap-[20px] items-start leading-[normal] not-italic text-[24px] ${is2 ? "inset-[91.25%_77.01%_0_0]" : "inset-[92.37%_77.01%_-1.12%_0] opacity-0"}`} data-node-id={is2 ? "2011:733" : "2011:683"}>
        <p className="relative shrink-0 text-[#b2b2b2] w-full" data-node-id={is2 ? "2011:734" : "2011:684"}>
          SHARE YOUR STORY.
        </p>
        <p className="relative shrink-0 text-white w-full" data-node-id={is2 ? "2011:735" : "2011:685"}>
          #ThingsWeLetPass
        </p>
      </div>
    </section>
  );
}

type Component4Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component4({ className, prop1 }: Component4Props) {
  const [revealed, interaction] = useVariant();
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="Exhibition dates and venue" data-scene="Component4" data-instance-id="2011:898" data-revealed={is2} className={className || "h-[830px] relative w-[1642px]"} data-node-id={is2 ? "2011:666" : "2011:664"}>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#dc2020] text-[40px] ${is2 ? "inset-[0_82.58%_94.22%_6.46%]" : "inset-[0_85.81%_94.22%_3.23%] opacity-0"}`} data-node-id={is2 ? "2011:667" : "2011:649"}>
        Dates
      </p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#dc2020] text-[40px] ${is2 ? "inset-[29.4%_44.34%_64.82%_46.1%]" : "inset-[29.4%_47.56%_64.82%_42.87%] opacity-0"}`} data-node-id={is2 ? "2011:668" : "2011:650"}>
        Venue
      </p>
      <div className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[0] not-italic text-[96px] text-white ${is2 ? "inset-[8.19%_50.97%_63.86%_10.11%]" : "inset-[8.19%_54.2%_63.86%_6.88%] opacity-0"}`} data-node-id={is2 ? "2011:669" : "2011:651"}>
        <p className="leading-[normal] mb-0">‘26.12.01</p>
        <p className="leading-[normal]">– ‘27.01.31</p>
      </div>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[96px] text-white ${is2 ? "inset-[36.87%_0_35.18%_49.03%]" : "inset-[36.87%_3.23%_35.18%_45.8%] opacity-0"}`} data-node-id={is2 ? "2011:670" : "2011:652"}>
        Oil Tank Culture Park, Seoul
      </p>
      <div className={`absolute aspect-[585/439] bottom-0 left-0 right-[64.37%] ${is2 ? "" : "opacity-0"}`} data-name="object5 1" data-node-id={is2 ? "2011:671" : "2011:653"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject51} alt="Grayscale artwork with two red squares" />
      </div>
    </section>
  );
}

type Component3Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component3({ className, prop1 }: Component3Props) {
  const [revealed, interaction] = useVariant();
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="About the exhibition" data-scene="Component3" data-instance-id="2011:897" data-revealed={is2} className={className || "h-[928px] relative w-[1698px]"} data-node-id={is2 ? "2011:616" : "2011:614"}>
      <div className={`absolute aspect-[310/315] left-[85.39%] right-0 ${is2 ? "top-0" : "opacity-0 top-[10px]"}`} data-name="object3 1" data-node-id={is2 ? "2011:617" : "2011:590"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject31} alt="Blurred circular image in a red square" />
      </div>
      <div className={`absolute aspect-[232/336] left-0 right-[83.16%] ${is2 ? "top-[514px]" : "opacity-0 top-[524px]"}`} data-name="object4 1" data-node-id={is2 ? "2011:618" : "2011:591"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject41} alt="Traffic signal behind a red square" />
      </div>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[32px] text-white ${is2 ? "inset-[13.58%_63.55%_69.61%_13.49%]" : "inset-[14.66%_63.55%_68.53%_13.49%] opacity-0"}`} data-node-id={is2 ? "2011:619" : "2011:592"}>
        This familiar sense of relief produced by the brain to reduce anxiety is called normalcy bias.
      </p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular","Noto_Sans:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#dc2020] text-[24px] ${is2 ? "inset-[73.49%_68.79%_23.38%_4.89%]" : "inset-[74.57%_68.79%_22.31%_4.89%] opacity-0"}`} data-node-id={is2 ? "2011:620" : "2011:593"}>{`“Surely nothing will happen.“ `}</p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#dc2020] text-[24px] ${is2 ? "inset-[77.69%_18.79%_19.18%_54.89%]" : "inset-[78.77%_18.79%_18.1%_54.89%] opacity-0"}`} data-node-id={is2 ? "2011:621" : "2011:594"}>
        Trigger Warning
      </p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[32px] text-white ${is2 ? "inset-[36.42%_42.52%_42.56%_22.67%]" : "inset-[37.5%_42.52%_41.49%_22.67%] opacity-0"}`} data-node-id={is2 ? "2011:622" : "2011:595"}>
        This exhibition follows how a moment of trivial carelessness, which one might laugh off, turns into an unspoken warning that collapses a person’s life, a city, and the planet we live on.
      </p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#c4c4c4] text-[20px] ${is2 ? "inset-[83.3%_0_3.77%_54.89%]" : "inset-[84.38%_0_2.69%_54.89%] opacity-0"}`} data-node-id={is2 ? "2011:623" : "2011:596"}>
        This exhibition deals with archival materials on actual [fatal accidents and disasters]. The exhibition contains news photographs and on-site audio recordings depicting the damage at the time, which may cause psychological shock or trauma depending on the visitor. If you experience any discomfort during your visit, please feel free to use the rest area outside the exhibition hall.
      </p>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[#dc2020] text-[24px] ${is2 ? "inset-[14.33%_4.59%_79.42%_79.15%]" : "inset-[15.41%_4.59%_78.34%_79.15%] opacity-0"}`} data-node-id={is2 ? "2011:624" : "2011:597"}>{`“It was fine until yesterday, wasn't it?”`}</p>
    </section>
  );
}

type Component2Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component2({ className, prop1 }: Component2Props) {
  const [revealed, interaction] = useVariant();
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="Signs of danger" data-scene="Component2" data-instance-id="2011:791" data-revealed={is2} className={className || "h-[560px] relative w-[1474px]"} data-node-id={is2 ? "2011:640" : "2011:638"}>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[48px] text-center text-white whitespace-nowrap ${is2 ? "inset-[89.64%_0_0_24.49%]" : "inset-[91.43%_0_-1.79%_24.49%] opacity-0"}`} data-node-id={is2 ? "2011:641" : "2011:632"}>
        Every day, we pass by countless signs of danger.
      </p>
      <div className="absolute bg-[#d9d9d9] inset-[0_84.8%_60%_0] opacity-0" data-node-id={is2 ? "2011:642" : "2011:633"} />
    </section>
  );
}

type Component1Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component1({ className, prop1 }: Component1Props) {
  const [revealed, interaction] = useVariant();
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="Normalcy Bias: Things We Let Pass" data-scene="Component1" data-instance-id="2008:308" data-revealed={is2} className={className || "h-[1055px] relative w-[1920px]"} data-node-id={is2 ? "2008:158" : "2008:156"}>
      <div className={`absolute aspect-[1920/491] left-0 right-0 ${is2 ? "top-[564px]" : "opacity-0 top-[574px]"}`} data-name="img1 1" data-node-id={is2 ? "2008:159" : "2008:111"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} alt="Grayscale close-up of an eye" />
      </div>
      <div className={`absolute aspect-[269/336] left-[80.05%] right-[6.35%] ${is2 ? "top-[670px]" : "opacity-0 top-[680px]"}`} data-name="object1 1" data-node-id={is2 ? "2008:160" : "2008:112"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject11} alt="Traffic cone behind a red square" />
      </div>
      <div className={`absolute aspect-[364/399] left-[8.8%] right-[73.65%] ${is2 ? "top-[160px]" : "opacity-0 top-[170px]"}`} data-name="object2 1" data-node-id={is2 ? "2008:161" : "2008:113"}>
        <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject21} alt="Alarm clock and umbrella behind a red square" />
      </div>
      <h1 className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[180px] text-center text-white whitespace-nowrap ${is2 ? "inset-[34.98%_18.28%_44.36%_18.28%]" : "inset-[35.92%_18.28%_43.41%_18.28%] opacity-0"}`} data-node-id={is2 ? "2008:162" : "2008:114"}>
        Normalcy Bias
      </h1>
      <p className={`[word-break:break-word] absolute font-["Inter:Regular",sans-serif] font-normal leading-[normal] not-italic text-[100px] text-center text-white whitespace-nowrap ${is2 ? "inset-[54.31%_25.16%_34.22%_25.16%]" : "inset-[55.26%_25.16%_33.27%_25.16%] opacity-0"}`} data-node-id={is2 ? "2008:163" : "2008:115"}>
        :Things We Let Pass
      </p>
      <div className={`absolute pointer-events-none ${is2 ? "h-[1055px] inset-0" : "h-[calc(100%+10px)] inset-[-10px_0_0_0]"}`} data-node-id={is2 ? "2008:164" : "2008:116"}>
        <div className={`bg-black content-stretch flex gap-[200px] items-center justify-center p-[24px] pointer-events-auto sticky top-0 ${is2 ? "" : "opacity-0"}`} data-name="Heading">
          <div className="h-[29px] overflow-clip relative shrink-0 w-[74px]" data-name="Nav" data-node-id={is2 ? "2008:165" : "2008:117"}>
            <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id={is2 ? "I2008:165;2005:25" : "I2008:117;2005:25"}>
              Home
            </p>
          </div>
          <div className="h-[29px] overflow-clip relative shrink-0 w-[184px]" data-name="Nav" data-node-id={is2 ? "2008:166" : "2008:118"}>
            <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id={is2 ? "I2008:166;2005:25" : "I2008:118;2005:25"}>
              About Exhibition
            </p>
          </div>
          <div className="h-[29px] overflow-clip relative shrink-0 w-[187px]" data-name="Nav" data-node-id={is2 ? "2008:167" : "2008:119"}>
            <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id={is2 ? "I2008:167;2005:25" : "I2008:119;2005:25"}>
              Special Lectures
            </p>
          </div>
          <div className="h-[29px] relative shrink-0 w-[184px]" data-name="Nav" data-node-id={is2 ? "2008:168" : "2008:120"}>
            <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id={is2 ? "I2008:168;2005:25" : "I2008:120;2005:25"}>
              Instagram Event
            </p>
          </div>
          <div className="h-[29px] overflow-clip relative shrink-0 w-[94px]" data-name="Nav" data-node-id={is2 ? "2008:169" : "2008:121"}>
            <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id={is2 ? "I2008:169;2005:25" : "I2008:121;2005:25"}>
              Reserve
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Desktop() {
  const { width } = useActiveBreakpoint();
  const zoom = width < 768 ? 1 : Math.min(1, width / 1920);
  return (
    <main className="site-frame relative bg-black" style={{ zoom, width: zoom < 1 ? 1920 : undefined, height: "6618px" }} data-route="page" data-breakpoint="true" data-breakpoint-id="node-2008_211" data-height="6618" data-name="Desktop" data-node-id="2008:211" data-width="1920">
      <Component1 className="absolute h-[1055px] left-0 right-0 top-0" />
      <Component2 className="absolute h-[560px] left-[43px] top-[1412px] w-[1474px]" />
      <Component3 className="absolute h-[928px] left-[111px] top-[2834px] w-[1698px]" />
      <Component4 className="absolute h-[830px] left-[111px] top-[4281px] w-[1642px]" />
      <Component5 className="absolute h-[891px] left-[103px] top-[5618px] w-[1714px]" />
    </main>
  );
}
