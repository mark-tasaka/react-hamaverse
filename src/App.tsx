import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'
import Header from './inc/Header'
import Footer from './inc/Footer'
import Home from './pages/Home'
import CharacterBios from './pages/CharacterBios'

import SnakeEyes from './pages/characters/SnakeEyes'
import Scarlett from './pages/characters/Scarlett'
import SoftMaster from './pages/characters/SoftMaster'
import BlindMaster from './pages/characters/BlindMaster'
import Billy from './pages/characters/Billy'
import HardMaster from './pages/characters/HardMaster'
import Stalker from './pages/characters/Stalker'
import Jinx from './pages/characters/Jinx'
import Tyrone from './pages/characters/Tyrone'
import SeanCollins from './pages/characters/SeanCollins'
import Sioban from './pages/characters/Sioban'
import StormShadow from './pages/characters/StormShadow'
import Marina from './pages/characters/Marina'
import Hawk from './pages/characters/Hawk'
import Wade from './pages/characters/Wade'
import Onihashi from './pages/characters/Onihashi'
import Shooter from './pages/characters/Shooter'
import Grunt from './pages/characters/Grunt'
import Hundtkinder from './pages/characters/Hundtkinder'
import Lola from './pages/characters/Lola'
import WhiteClown from './pages/characters/WhiteClown'
import Orlovsky from './pages/characters/Orlovsky'
import PalePeony from './pages/characters/PalePeony'
import Zartan from './pages/characters/Zartan'
import Clutch from './pages/characters/Clutch'
import FredBroca from './pages/characters/FredBroca'
import Baroness from './pages/characters/Baroness'
import RockRoll from './pages/characters/RockRoll'
import Mosiev from './pages/characters/Mosiev'
import Firefly from './pages/characters/Firefly'
import CobraCommander from './pages/characters/CobraCommander'
import ObakeObaasan from './pages/characters/ObakeObaasan'
import Zarana from './pages/characters/Zarana'
import RoadPig from './pages/characters/RoadPig'
import LadyJay from './pages/characters/LadyJay'
import Flint from './pages/characters/Flint'
import Fred7 from './pages/characters/Fred7'
import Candy from './pages/characters/Candy'
import RipCord from './pages/characters/RipCord'
import Austin from './pages/characters/Austin'
import Appel from './pages/characters/Appel'
import ScrapIron from './pages/characters/ScrapIron'
import DeepSix from './pages/characters/DeepSix'
import Leatherneck from './pages/characters/Leatherneck'
import Flagg from './pages/characters/Flagg'
import Zap from './pages/characters/Zap'
import Breaker from './pages/characters/Breaker'
import Russ from './pages/characters/Russ'
import Raptor from './pages/characters/Raptor'
import Minh from './pages/characters/Minh'
import Venom from './pages/characters/Venom'
import CrocMaster from './pages/characters/CrocMaster'
import Kwinn from './pages/characters/Kwinn'
import Magda from './pages/characters/Magda'
import Metz from './pages/characters/Metz'
import Steeler from './pages/characters/Steeler'
import Flash from './pages/characters/Flash'
import CoverGirl from './pages/characters/CoverGirl'
import WildBill from './pages/characters/WildBill'
import Burkhart from './pages/characters/Burkhart'
import Duke from './pages/characters/Duke'
import Olga from './pages/characters/Olga'
import Raymond from './pages/characters/Raymond'
import Roadblock from './pages/characters/Roadblock'
import Crowther from './pages/characters/Crowther'
import Laura from './pages/characters/Laura'
import Dawn from './pages/characters/Dawn'
import Unnamed from './pages/characters/Unnamed'
import Fred23 from './pages/characters/Fred23'
import Timber from './pages/characters/Timber'
import QuickKick from './pages/characters/QuickKick'
import Heather from './pages/characters/HeatherCollins'

import ComicIssues from './pages/ComicIssues'
import Issue21 from './pages/issues/Issue21'
import Issue26 from './pages/issues/Issue26'
import Issue27 from './pages/issues/Issue27'
import Issue93 from './pages/issues/Issue93'
import Issue94 from './pages/issues/Issue94'
import Issue95 from './pages/issues/Issue95'
import Issue96 from './pages/issues/Issue96'
import Resources from './pages/Resources'
import Tribute from './pages/Tribute'
import Contact from './pages/Contact'
import Updates from './pages/Updates'
import WishList from './pages/WishList'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/character-bios" element={<CharacterBios />} />
          <Route path="/character-bios/SnakeEyes" element={<SnakeEyes />} />
          <Route path="/character-bios/Scarlett" element={<Scarlett />} />
          <Route path="/character-bios/SoftMaster" element={<SoftMaster />} />
          <Route path="/character-bios/BlindMaster" element={<BlindMaster />} />
          <Route path="/character-bios/Billy" element={<Billy />} />
          <Route path="/character-bios/HardMaster" element={<HardMaster />} />
          <Route path="/character-bios/Stalker" element={<Stalker />} />
          <Route path="/character-bios/Jinx" element={<Jinx />} />
          <Route path="/character-bios/Tyrone" element={<Tyrone />} />
          <Route path="/character-bios/SeanCollins" element={<SeanCollins />} />
          <Route path="/character-bios/Sioban" element={<Sioban />} />
          <Route path="/character-bios/StormShadow" element={<StormShadow />} />
          <Route path="/character-bios/Marina" element={<Marina />} />
          <Route path="/character-bios/Hawk" element={<Hawk />} />
          <Route path="/character-bios/Wade" element={<Wade />} />
          <Route path="/character-bios/Onihashi" element={<Onihashi />} />
          <Route path="/character-bios/Shooter" element={<Shooter />} />
          <Route path="/character-bios/Grunt" element={<Grunt />} />
          <Route path="/character-bios/Hundtkinder" element={<Hundtkinder />} />
          <Route path="/character-bios/Lola" element={<Lola />} />
          <Route path="/character-bios/WhiteClown" element={<WhiteClown />} />
          <Route path="/character-bios/Orlovsky" element={<Orlovsky />} />
          <Route path="/character-bios/PalePeony" element={<PalePeony />} />
          <Route path="/character-bios/Zartan" element={<Zartan />} />
          <Route path="/character-bios/Clutch" element={<Clutch />} />
          <Route path="/character-bios/FredBroca" element={<FredBroca />} />
          <Route path="/character-bios/Baroness" element={<Baroness />} />
          <Route path="/character-bios/RockRoll" element={<RockRoll />} />
          <Route path="/character-bios/Mosiev" element={<Mosiev />} />
          <Route path="/character-bios/Firefly" element={<Firefly />} />
          <Route path="/character-bios/CobraCommander" element={<CobraCommander />} />
          <Route path="/character-bios/ObakeObaasan" element={<ObakeObaasan />} />
          <Route path="/character-bios/Zarana" element={<Zarana />} />
          <Route path="/character-bios/RoadPig" element={<RoadPig />} />
          <Route path="/character-bios/LadyJay" element={<LadyJay />} />
          <Route path="/character-bios/Flint" element={<Flint />} />
          <Route path="/character-bios/Fred7" element={<Fred7 />} />
          <Route path="/character-bios/Candy" element={<Candy />} />
          <Route path="/character-bios/RipCord" element={<RipCord />} />
          <Route path="/character-bios/Austin" element={<Austin />} />
          <Route path="/character-bios/Appel" element={<Appel />} />
          <Route path="/character-bios/ScrapIron" element={<ScrapIron />} />
          <Route path="/character-bios/DeepSix" element={<DeepSix />} />
          <Route path="/character-bios/Leatherneck" element={<Leatherneck />} />
          <Route path="/character-bios/Flagg" element={<Flagg />} />
          <Route path="/character-bios/Zap" element={<Zap />} />
          <Route path="/character-bios/Breaker" element={<Breaker />} />
          <Route path="/character-bios/Russ" element={<Russ />} />
          <Route path="/character-bios/Raptor" element={<Raptor />} />
          <Route path="/character-bios/Minh" element={<Minh />} />
          <Route path="/character-bios/Venom" element={<Venom />} />
          <Route path="/character-bios/CrocMaster" element={<CrocMaster />} />
          <Route path="/character-bios/Kwinn" element={<Kwinn />} />
          <Route path="/character-bios/Magda" element={<Magda />} />
          <Route path="/character-bios/Metz" element={<Metz />} />
          <Route path="/character-bios/Steeler" element={<Steeler />} />
          <Route path="/character-bios/Flash" element={<Flash />} />
          <Route path="/character-bios/CoverGirl" element={<CoverGirl />} />
          <Route path="/character-bios/WildBill" element={<WildBill />} />
          <Route path="/character-bios/Burkhart" element={<Burkhart />} />
          <Route path="/character-bios/Duke" element={<Duke />} />
          <Route path="/character-bios/Olga" element={<Olga />} />
          <Route path="/character-bios/Raymond" element={<Raymond />} />
          <Route path="/character-bios/Roadblock" element={<Roadblock />} />
          <Route path="/character-bios/Crowther" element={<Crowther />} />
          <Route path="/character-bios/Laura" element={<Laura />} />
          <Route path="/character-bios/Dawn" element={<Dawn />} />
          <Route path="/character-bios/Unnamed" element={<Unnamed />} />
          <Route path="/character-bios/Fred23" element={<Fred23 />} />
          <Route path="/character-bios/Timber" element={<Timber />} />
          <Route path="/character-bios/QuickKick" element={<QuickKick />} />
          <Route path="/character-bios/HeatherCollins" element={<Heather />} />
          <Route path="/comic-issues" element={<ComicIssues />} />
          <Route path="/comic-issues/Issue21" element={<Issue21 />} />
          <Route path="/comic-issues/Issue26" element={<Issue26 />} />
          <Route path="/comic-issues/Issue27" element={<Issue27 />} />
          <Route path="/comic-issues/Issue93" element={<Issue93 />} />
          <Route path="/comic-issues/Issue94" element={<Issue94 />} />
          <Route path="/comic-issues/Issue95" element={<Issue95 />} />
          <Route path="/comic-issues/Issue96" element={<Issue96 />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/tribute" element={<Tribute />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/wishList" element={<WishList />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App