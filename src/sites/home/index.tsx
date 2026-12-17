import { SiteImage, useVariant } from "../shared";
import { useActiveBreakpoint } from "./breakpoint";
import "./styles.css";

const imgObject61 = "/assets/582434a20b809cc3ada31195db7738a4d19f3cf0.png";
const imgImg11 = "/assets/fe2cf71a4e2436499319fd344a1cfd962e936cc5.png";
const imgObject11 = "/assets/491979473eb29ce554499e824dd5cf2f2c0b8026.png";
const imgObject21 = "/assets/248f8c49ed4af0bd1765a4e0e610cc399f5aaf9d.png";
const imgObject31 = "/assets/ef3e7fb66c22dc57470cc72a30ebc5c1fa3e5820.png";
const imgObject41 = "/assets/c0d61cea4a072ede472703727cc47579e124fad8.png";
const imgObject51 = "/assets/b4496862e610474bbac13511ff6e5194a8eabf40.png";

type Component5Props = {
  className?: string;
  prop1?: "기본" | "베리언트2";
};

function Component5({ className, prop1 }: Component5Props) {
  const [revealed, interaction] = useVariant(500);
  const is2 = prop1 ? prop1 === "베리언트2" : revealed;
  return (
    <section {...interaction} aria-label="Stay connected" data-scene="Component5" data-instance-id="2011:761" data-revealed={is2} className={className || "h-[891px] relative w-[1714px]"} data-node-id={is2 ? "2011:722" : "2011:720"}>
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

function Object61() {
  return (
    <div className="absolute h-[330px] left-[calc(60%+65px)] top-[5622px] w-[331px]" data-name="object6 1" data-node-id="2010:445">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject61} alt="Two translucent red squares" />
    </div>
  );
}

function Img11() {
  return (
    <div className="absolute aspect-[1920/491] left-0 right-0 top-[587px]" data-name="img1 1" data-node-id="2002:7">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} alt="Grayscale close-up of an eye" />
    </div>
  );
}

function Object11() {
  return (
    <div className="absolute h-[327px] left-[calc(80%+1px)] top-[693px] w-[261px]" data-name="object1 1" data-node-id="2003:10">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject11} alt="Traffic cone behind a red square" />
    </div>
  );
}

function Object21() {
  return (
    <div className="absolute h-[369px] right-[calc(60%+262px)] top-[183px] w-[337px]" data-name="object2 1" data-node-id="2003:11">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject21} alt="Alarm clock and umbrella behind a red square" />
    </div>
  );
}

function Object31() {
  return (
    <div className="absolute h-[252px] left-[calc(80%+38px)] top-[2830px] w-[248px]" data-name="object3 1" data-node-id="2010:379">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject31} alt="Blurred circular image in a red square" />
    </div>
  );
}

function Object41() {
  return (
    <div className="absolute h-[414px] left-[124px] top-[3344px] w-[286px]" data-name="object4 1" data-node-id="2010:380">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject41} alt="Traffic signal behind a red square" />
    </div>
  );
}

function NormalcyBias() {
  return (
    <h1 className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-1/2 not-italic text-[180px] text-center text-white top-[392px] whitespace-nowrap" data-node-id="2004:22">
      Normalcy Bias
    </h1>
  );
}

function ThingsWeLetPass() {
  return (
    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-1/2 not-italic text-[100px] text-center text-white top-[596px] whitespace-nowrap" data-node-id="2006:37">
      :Things We Let Pass
    </p>
  );
}

function EveryDayWePassByCountlessSignsOfDanger() {
  return (
    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+0.5px)] not-italic text-[48px] text-center text-white top-[calc(50%-1866px)] whitespace-nowrap" data-node-id="2009:356">
      Every day, we pass by countless signs of danger.
    </p>
  );
}

function ThisFamiliarSenseOfReliefProducedByTheBrainToReduceAnxietyIsCalledNormalcyBias() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[353px] not-italic text-[32px] text-white top-[calc(50%-824px)] w-[390px]" data-node-id="2009:359">
      This familiar sense of relief produced by the brain to reduce anxiety is called normalcy bias.
    </p>
  );
}

function SurelyNothingWillHappen() {
  return <p className="[word-break:break-word] absolute font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal leading-[normal] left-[207px] not-italic text-[#dc2020] text-[24px] top-[calc(50%-268px)] w-[447px]" data-node-id="2009:365">{`“Surely nothing will happen.“ `}</p>;
}

function TriggerWarning() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic right-[calc(20%+480px)] text-[#dc2020] text-[24px] top-[calc(50%-229px)] translate-x-full w-[447px]" data-node-id="2010:374">
      Trigger Warning
    </p>
  );
}

function Dates() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[230px] not-italic text-[#dc2020] text-[40px] top-[calc(50%+526px)] w-[180px]" data-node-id="2010:390">
      Dates
    </p>
  );
}

function Venue() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%-79px)] not-italic text-[#dc2020] text-[40px] top-[calc(50%+770px)] w-[157px]" data-node-id="2010:393">
      Venue
    </p>
  );
}

function ThisExhibitionFollowsHowAMomentOfTrivialCarelessnessWhichOneMightLaughOffTurnsIntoAnUnspokenWarningThatCollapsesAPersonsLifeACityAndThePlanetWeLiveOn() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(20%+125px)] not-italic text-[32px] text-white top-[calc(50%-612px)] w-[591px]" data-node-id="2009:362">
      This exhibition follows how a moment of trivial carelessness, which one might laugh off, turns into an unspoken warning that collapses a person’s life, a city, and the planet we live on.
    </p>
  );
}

function Component261201270131() {
  return (
    <div className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-[290px] not-italic text-[96px] text-white top-[calc(50%+594px)] w-[639px]" data-node-id="2010:384">
      <p className="leading-[normal] mb-0">‘26.12.01</p>
      <p className="leading-[normal]">– ‘27.01.31</p>
    </div>
  );
}

function OilTankCultureParkSeoul() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic right-[991px] text-[96px] text-white top-[calc(50%+832px)] translate-x-full w-[837px]" data-node-id="2010:387">
      Oil Tank Culture Park, Seoul
    </p>
  );
}

function Frame1() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[20px] items-start left-[108px] not-italic text-[24px] top-[6250px] w-[394px]" data-node-id="2010:410">
      <div className="leading-[0] relative shrink-0 text-[#b2b2b2] w-full" data-node-id="2010:398">
        <p className="leading-[normal] mb-0">STAY CONNECTED.</p>
        <p className="leading-[normal]">FOLLOW THE SIGNS.</p>
      </div>
      <p className="leading-[normal] relative shrink-0 text-white w-full" data-node-id="2010:401">
        @normalcy_bias
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[15px] items-end justify-center leading-[normal] not-italic right-[98px] text-[32px] text-right top-[5796px] w-[394px]" data-node-id="2010:414">
      <p className="relative shrink-0 text-[#dc2020] w-[437px]" data-node-id="2010:415">
        See Beyond
      </p>
      <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 text-white underline w-[437px]" data-node-id="2010:416">
        See What You’ve Missed ↗
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[15px] items-end justify-center leading-[normal] not-italic right-[98px] text-[32px] text-right top-[5963px] w-[394px]" data-node-id="2010:434">
      <p className="relative shrink-0 text-[#dc2020] w-[490px]" data-node-id="2010:435">
        Listen Beyond
      </p>
      <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 text-white underline w-[490px]" data-node-id="2010:436">
        Special Lectures Reservation↗
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[20px] items-start leading-[normal] left-[108px] not-italic text-[24px] top-[6435px] w-[394px]" data-node-id="2010:412">
      <p className="relative shrink-0 text-[#b2b2b2] w-full" data-node-id="2010:404">
        SHARE YOUR STORY.
      </p>
      <p className="relative shrink-0 text-white w-full" data-node-id="2010:405">
        #ThingsWeLetPass
      </p>
    </div>
  );
}

function ThisExhibitionDealsWithArchivalMaterialsOnActualFatalAccidentsAndDisastersTheExhibitionContainsNewsPhotographsAndOnSiteAudioRecordingsDepictingTheDamageAtTheTimeWhichMayCausePsychologicalShockOrTraumaDependingOnTheVisitorIfYouExperienceAnyDiscomfortDuringYourVisitPleaseFeelFreeToUseTheRestAreaOutsideTheExhibitionHall() {
  return (
    <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(40%+288px)] not-italic text-[#c4c4c4] text-[20px] top-[calc(50%-177px)] w-[766px]" data-node-id="2010:371">
      This exhibition deals with archival materials on actual [fatal accidents and disasters]. The exhibition contains news photographs and on-site audio recordings depicting the damage at the time, which may cause psychological shock or trauma depending on the visitor. If you experience any discomfort during your visit, please feel free to use the rest area outside the exhibition hall.
    </p>
  );
}

function Heading() {
  return (
    <div className="absolute h-[7537px] inset-[23px_0_0_0] pointer-events-none z-20" data-node-id="2007:49">
      <div className="bg-black content-stretch flex gap-[200px] items-center justify-center p-[24px] pointer-events-auto sticky top-0" data-name="Heading">
        <div className="h-[29px] overflow-clip relative shrink-0 w-[74px]" data-name="Nav" data-node-id="2005:34">
          <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id="I2005:34;2005:25">
            Home
          </p>
        </div>
        <div className="h-[29px] overflow-clip relative shrink-0 w-[184px]" data-name="Nav" data-node-id="2007:43">
          <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id="I2007:43;2005:25">
            About Exhibition
          </p>
        </div>
        <div className="h-[29px] overflow-clip relative shrink-0 w-[187px]" data-name="Nav" data-node-id="2007:45">
          <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id="I2007:45;2005:25">
            Special Lectures
          </p>
        </div>
        <div className="h-[29px] relative shrink-0 w-[184px]" data-name="Nav" data-node-id="2007:47">
          <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id="I2007:47;2005:25">
            Instagram Event
          </p>
        </div>
        <div className="h-[29px] overflow-clip relative shrink-0 w-[94px]" data-name="Nav" data-node-id="2007:41">
          <p className="[word-break:break-word] absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-0 not-italic text-[24px] text-white top-0 whitespace-nowrap" data-node-id="I2007:41;2005:25">
            Reserve
          </p>
        </div>
      </div>
    </div>
  );
}

function Object51() {
  return (
    <div className="absolute h-[439px] left-[124px] top-[4697px] w-[585px]" data-name="object5 1" data-node-id="2010:396">
      <SiteImage className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObject51} alt="Grayscale artwork with two red squares" />
    </div>
  );
}

function ItWasFineUntilYesterdayWasntIt() {
  return <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(60%+316px)] not-italic text-[#dc2020] text-[24px] top-[calc(50%-817px)] w-[276px]" data-node-id="2010:447">{`“It was fine until yesterday, wasn't it?”`}</p>;
}

function Rectangle1() {
  return <div className="absolute bg-[#d9d9d9] left-[43px] opacity-0 size-[224px] top-[1412px]" data-node-id="2011:630" />;
}

export default function Desktop() {
  const { width } = useActiveBreakpoint();
  const zoom = width < 768 ? 1 : Math.min(1, width / 1920);
  return (
    <main className="site-frame relative bg-black" style={{ zoom, width: zoom < 1 ? 1920 : undefined, height: "7560px" }} data-route="home" data-breakpoint="true" data-breakpoint-id="node-0_4" data-height="7560" data-name="Desktop" data-node-id="0:4" data-width="1920">
      <Object61 />
      <Img11 />
      <Object11 />
      <Object21 />
      <Object31 />
      <Object41 />
      <NormalcyBias />
      <ThingsWeLetPass />
      <EveryDayWePassByCountlessSignsOfDanger />
      <ThisFamiliarSenseOfReliefProducedByTheBrainToReduceAnxietyIsCalledNormalcyBias />
      <SurelyNothingWillHappen />
      <TriggerWarning />
      <Dates />
      <Venue />
      <ThisExhibitionFollowsHowAMomentOfTrivialCarelessnessWhichOneMightLaughOffTurnsIntoAnUnspokenWarningThatCollapsesAPersonsLifeACityAndThePlanetWeLiveOn />
      <Component261201270131 />
      <OilTankCultureParkSeoul />
      <Frame1 />
      <Frame3 />
      <Frame4 />
      <Frame2 />
      <ThisExhibitionDealsWithArchivalMaterialsOnActualFatalAccidentsAndDisastersTheExhibitionContainsNewsPhotographsAndOnSiteAudioRecordingsDepictingTheDamageAtTheTimeWhichMayCausePsychologicalShockOrTraumaDependingOnTheVisitorIfYouExperienceAnyDiscomfortDuringYourVisitPleaseFeelFreeToUseTheRestAreaOutsideTheExhibitionHall />
      <Heading />
      <Object51 />
      <ItWasFineUntilYesterdayWasntIt />
      <Rectangle1 />
      <Component5 className="absolute h-[891px] left-[-241px] top-[6664px] w-[1714px]" />
    </main>
  );
}
