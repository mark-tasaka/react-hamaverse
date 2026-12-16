import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Common.css';
import './css/CharacterProfile.css';

import heather1 from './img/heather/heather_1.png';
import heather2 from './img/heather/heather_2.png';
import heather3 from './img/heather/heather_3.png';
import heather4 from './img/heather/heather_4.png';
import heather5 from './img/heather/heather_5.png';
import heather6 from './img/heather/heather_6.png';
import heather7 from './img/heather/heather_7.png';
import heather8 from './img/heather/heather_8.png';

const HeatherCollins: React.FC = () => {
  return (
    <main className="character-profile-page">
      <div className="container">
        <h1 className="character-profile-title">Heather Collins</h1>

        <p className="profile-intro">
          Heather Collins is the adopted daughter of <Link to="/character-bios/Wade">Wade Collins</Link>, who served in Vietnam alongside <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, <Link to="/character-bios/Stalker">Stalker</Link>, and <Link to="/character-bios/StormShadow">Storm Shadow</Link>. Heather grows up alongside her brother, <Link to="/character-bios/SeanCollins">Sean Collins</Link>, in a household built on a Cobra cover story. A tech-savvy and resourceful young woman, she later puts those skills to use against Cobra, infiltrating its databanks in Springfield, bluffing her way past the <Link to="/character-bios/Baroness">Baroness</Link>, and striking a deal with <Link to="/character-bios/Zartan">Zartan</Link>. She also partners with <Link to="/character-bios/Dawn">Dawn</Link> in an effort to rescue her parents and destroy Cobra's Brainwave Scanner.
        </p>

        <section className="profile-block">
          <h2 className="profile-block-title">Staten Island Home</h2>
          <img src={heather1} alt="Heather's childhood home on Staten Island" className="profile-block-img" />
          <p>
            Heather's parents are Cobra agents. Her father is a Crimson Guardsman named <Link to="/character-bios/FredBroca">Fred Broca</Link>, the original Fred in the Fred series of Crimson Guards. The Broca family purchases a home next to Fort Wadsworth on Staten Island, and Heather moves in with her family. Heather's parents set up Cobra surveillance equipment in their home (Issue #30). One day, Destro and <Link to="/character-bios/Firefly">Firefly</Link> arrive at the family's home and collect Heather's father for a mission of great importance (Issue #31).
          </p>
          <p>
            A week later, Heather's father returns home. Heather and <Link to="/character-bios/SeanCollins">Sean</Link> run out to greet him, only to discover that the man claiming to be their father is a different person, though he looks the same. The man who greets them is actually <Link to="/character-bios/Wade">Fred II</Link>, who has had plastic surgery to resemble all the other Freds in the series (Issue #32).
          </p>
          <p>
            The Brocas are at the mall when Spirit grabs <Link to="/character-bios/Wade">Fred II</Link> by the shoulder and tells him he had better come along for some questions. Mrs. Broca strikes Spirit in the head with her purse, while Heather and <Link to="/character-bios/SeanCollins">Sean</Link> kick his kneecaps, knocking him to the ground. The family flees.
          </p>
          <p>
            They run to the parking lot and jump into their car. Mrs. Broca throws grenades into the parked G.I. Joe V.A.M.P., destroying it. The Joes are forced to commandeer Bongo the Balloon Bear's van, taking <Link to="/character-bios/Candy">Bongo</Link> along as the driver, and chase the Broca family through the streets of Staten Island. Eventually, the Brocas escape (Issue #33).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Leaving Cobra</h2>
          <img src={heather2} alt="The Broca family leaving Cobra" className="profile-block-img" />
          <p>
            <Link to="/character-bios/Wade">Fred II</Link> falls ill with pneumonia. His wife calls a doctor, but <Link to="/character-bios/Wade">Fred II</Link> insists on returning to duty despite the doctor's advice. After the doctor leaves, Heather's parents argue. <Link to="/character-bios/Wade">Fred II</Link> tells his wife, "Why should you care? I'm not your real husband. Your real husband is dead." Mrs. Broca cries, saying she had thought he might have cared. With tears in their eyes, Heather and <Link to="/character-bios/SeanCollins">Sean</Link> watch the scene play out from the next room. <Link to="/character-bios/Wade">Fred II</Link> then departs, taking the car on a mission (Issue #42).
          </p>
          <p>
            Days later, <Link to="/character-bios/Wade">Fred II</Link> returns home with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link>. He tells his adopted family that he was wrong, and that it took real friends to show him he had been used by Cobra. Looking at his family, he says, "I am not your husband and father — I am a burnt-out <Link to="/character-bios/Wade">Wade Collins</Link> wearing Fred's face." <Link to="/character-bios/Wade">Wade</Link> tells them that <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link> will help them start new lives away from Cobra, and that they do not need to stay with him.
          </p>
          <p>
            As <Link to="/character-bios/Wade">Wade</Link> walks out of the house, Heather and <Link to="/character-bios/SeanCollins">Sean</Link> call out "Dad," truly accepting <Link to="/character-bios/Wade">Wade</Link> as their father for the first time. Tears fill his eyes. <Link to="/character-bios/Wade">Wade</Link> turns to see his wife holding a suitcase. "Wade," she says, "we have a long drive ahead of us to start our new life together" (Issue #43).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Welcoming Marina to the Family</h2>
          <img src={heather3} alt="Heather and Sean meeting their adopted sister Marina" className="profile-block-img" />
          <p>
            Years pass. The Collins family moves to another part of America, away from Cobra. One day, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, <Link to="/character-bios/Scarlett">Scarlett</Link>, and <Link to="/character-bios/Stalker">Stalker</Link> arrive with a new addition to the family: their adopted sister, <Link to="/character-bios/Marina">Marina</Link>, whose family was killed in Borovia from ethnic cleansing. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> had brought <Link to="/character-bios/Marina">Marina</Link> back to America. Heather, <Link to="/character-bios/SeanCollins">Sean</Link>, and their parents welcome <Link to="/character-bios/Marina">Marina</Link> to her new family (Issue #108).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">A Sham Funeral and a Narrow Escape</h2>
          <img src={heather4} alt="The Collins family survives Cobra's attack on their home" className="profile-block-img" />
          <p className="italics">
            After taking time to reflect on <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' letter (Issue #155), Heather's brother, <Link to="/character-bios/SeanCollins">Sean</Link>, decides to enlist in the Army. He goes on to complete Ranger, Airborne, and Special Forces schools, and serves two tours as a Special Forces operator in Afghanistan. He later joins G.I. Joe.
          </p>
          <p>
            To keep <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' death a secret from Cobra, <Link to="/character-bios/Hawk">Hawk</Link> asks <Link to="/character-bios/SeanCollins">Sean</Link> to become <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, maintaining the illusion that he is still alive. To keep up appearances, a funeral is held for <Link to="/character-bios/SeanCollins">Sean</Link>, with no one outside G.I. Joe aware that he is actually alive. A funeral with full military honors is held for the family at Arlington National Cemetery, and a coffin is laid to rest. Heather's father, <Link to="/character-bios/Wade">Wade</Link>, questions his son's death, noting that the security at the funeral was far too lax, and he suspects the whole thing is a sham.
          </p>
          <p>
            Wanting to punish the Collins family, <Link to="/character-bios/CobraCommander">Cobra Commander</Link> has <Link to="/character-bios/Firefly">Firefly</Link> plant explosives that detonate their house (Issue #215). Fortunately, <Link to="/character-bios/Wade">Wade</Link>'s instincts and knowledge of Cobra pay off. He hides his family in the basement, saving them from the blast. The basement conceals a secret escape tunnel leading to the garden shed, where cash, new passports, and other essentials are stashed away (Issue #216).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">A New Home in Springfield</h2>
          <img src={heather5} alt="The Collins family moves to Springfield" className="profile-block-img" />
          <p>
            Heather's father, <Link to="/character-bios/Wade">Wade</Link>, moves the family to the Cobra-occupied town of Springfield, believing it is the last place Cobra would think to look for them. Heather's hacking skills allow the family to secure the home. <Link to="/character-bios/Wade">Wade</Link> assumes the identity of Fred 96. Heather runs scans throughout the new home, ensuring there are no snooping devices (Issue #233).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Hacking Cobra in Springfield</h2>
          <img src={heather6} alt="Heather hacks Cobra's files in Springfield" className="profile-block-img" />
          <p>
            Once the family settles into their new home, <Link to="/character-bios/Wade">Wade</Link> drops Heather off at the Springfield Community Center, where she can hack critical Cobra files from the basement server room. Heather times her arrival to correspond with Dr. Mindbender's schedule, as he is out of town. She sees the <Link to="/character-bios/Baroness">Baroness</Link> and Destro, who is actually <Link to="/character-bios/Zartan">Zartan</Link> in disguise, enter the server room. Heather stealthily follows behind.
          </p>
          <p>
            The <Link to="/character-bios/Baroness">Baroness</Link> confronts Heather. Heather claims she is Dr. Mindbender's assistant and is checking the cooling gear. The <Link to="/character-bios/Baroness">Baroness</Link> leaves Heather with Destro and goes to find Dr. Mindbender to confirm Heather's story. After the <Link to="/character-bios/Baroness">Baroness</Link> leaves, <Link to="/character-bios/Zartan">Zartan</Link> asks Heather why he should not call her out to the Vipers. Heather explains that she knows of the three traps Dr. Mindbender set and knows his passwords, as they are his birthday.
          </p>
          <p>
            Heather extracts the data. As she is about to leave, the <Link to="/character-bios/Baroness">Baroness</Link> arrives, saying that Dr. Mindbender could not have sent her, as he is out of town. <Link to="/character-bios/Zartan">Zartan</Link> appears in the guise of Dr. Mindbender, saying that his orthodontist convention was cancelled and he came back to Springfield. The <Link to="/character-bios/Baroness">Baroness</Link> believes <Link to="/character-bios/Zartan">Zartan</Link>, and Heather departs with the data. She returns to the car parked outside, with <Link to="/character-bios/Wade">Wade</Link> waiting inside. They drive off (Issue #234).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Rescuing Her Parents from the Brainwave Scanner</h2>
          <img src={heather7} alt="Heather and Dawn rescue the Collins family from the Brainwave Scanner" className="profile-block-img" />
          <p>
            Things go smoothly in the Collins household for some time, until one day their neighbor, Fred 57, reports his suspicions about the Collins family to the authorities. Cobra raids the Collins home, with <Link to="/character-bios/Wade">Wade</Link> and his wife putting up a resistance. Heather is out shopping when the raid occurs. <Link to="/character-bios/Wade">Wade</Link> and his wife are arrested and taken away.
          </p>
          <p>
            As they are being hauled away, Heather arrives at their neighbor's house, armed. She ties up Fred 57 and his family and obtains access to the family's secret room, containing uniforms and weapons (Issue #238). Heather obtains Fred 57's Crimson Guard Immortal uniform and weapons. She travels to the basement of the Springfield Community Center, where her parents have been taken. Her parents, along with Senator Ling-Torres, are hooked up to the Brainwave Scanner.
          </p>
          <p>
            Outside the lab, Heather runs into <Link to="/character-bios/Dawn">Dawn Mareno</Link>, disguised as a Springfield police officer. The two join forces. Outside, waiting in a van for <Link to="/character-bios/Dawn">Dawn</Link>, are <Link to="/character-bios/Zartan">Zartan</Link>, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, <Link to="/character-bios/SeanCollins">Sean Collins</Link> (as <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>), and Obake Obaasan (Issue #239). Heather and <Link to="/character-bios/Dawn">Dawn</Link> infiltrate the lab and free Heather's parents and Senator Ling-Torres from the Brainwave Scanner. <Link to="/character-bios/Wade">Wade</Link> sees the body language of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> on the monitor and realizes that it is <Link to="/character-bios/SeanCollins">Sean</Link>, his son. <Link to="/character-bios/Dawn">Dawn</Link> hooks Dr. Mindbender up to the scanner while Heather inserts a virus through a USB drive.
          </p>
          <p>
            Obake Obaasan, <Link to="/character-bios/SeanCollins">Sean</Link>, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and <Link to="/character-bios/Zartan">Zartan</Link> enter. Heather and her parents embrace <Link to="/character-bios/SeanCollins">Sean</Link> (Issue #240). The Dreadnoks arrive, and <Link to="/character-bios/Zartan">Zartan</Link> and the Dreadnoks work with the group, allowing them to escape (Issue #241).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Heather's Father Laid to Rest at Arlington</h2>
          <img src={heather8} alt="Wade Collins' last mission and funeral" className="profile-block-img" />
                    <p>
            Heather's father, <Link to="/character-bios/Wade">Wade Collins</Link>, travels to the Cobra Island Casino Resort after receiving a letter from <Link to="/character-bios/SeanCollins">Sean</Link>. In the jungle outside the casino, <Link to="/character-bios/Wade">Wade</Link> meets <Link to="/character-bios/StormShadow">Storm Shadow</Link> and is later joined by <Link to="/character-bios/SeanCollins">Sean</Link> and <Link to="/character-bios/Laura">Laura 343</Link>, a Siegie who switched sides to rescue him.
          </p>
          <p>
            Vipers attack, and <Link to="/character-bios/Wade">Wade</Link> is wounded. He orders a reluctant <Link to="/character-bios/SeanCollins">Sean</Link> to leave him behind and get <Link to="/character-bios/Laura">Laura</Link> off the island, because she sacrificed everything to save him. <Link to="/character-bios/SeanCollins">Sean</Link> and <Link to="/character-bios/Laura">Laura</Link> depart, while <Link to="/character-bios/StormShadow">Storm Shadow</Link> stays with <Link to="/character-bios/Wade">Wade</Link>.
          </p>
          <p>
            Another wave of Vipers strikes, but <Link to="/character-bios/Scarlett">Scarlett</Link> and <Link to="/character-bios/Stalker">Stalker</Link> arrive to join the fight. The W.H.A.L.E. follows, carrying <Link to="/character-bios/SeanCollins">Sean</Link>, <Link to="/character-bios/Laura">Laura</Link>, <Link to="/character-bios/Dawn">Dawn</Link> (who escaped on her own), and a prisoner, <Link to="/character-bios/CobraCommander">Cobra Commander</Link>. The W.H.A.L.E.'s firepower forces the Vipers to retreat, and <Link to="/character-bios/SeanCollins">Sean</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link> board the craft.
          </p>
          <p>
            The W.H.A.L.E. enters Dr. Mindbender's lab through a hidden loading bay, where the group meets the original <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. As Serpentor Khan starts the countdown for the mutant virus bomb, the W.H.A.L.E. departs with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> aboard and <Link to="/character-bios/CobraCommander">Cobra Commander</Link> still a prisoner (Issue #300).
          </p>
          <p>
            <Link to="/character-bios/Wade">Wade</Link> and <Link to="/character-bios/Laura">Laura</Link> are tasked with guarding <Link to="/character-bios/CobraCommander">Cobra Commander</Link> in the W.H.A.L.E.'s cargo hold as the Joes pull away from the island. <Link to="/character-bios/CobraCommander">Cobra Commander</Link> strikes <Link to="/character-bios/Laura">Laura</Link>, disarming her and seizing her pistol. <Link to="/character-bios/Wade">Wade</Link> throws himself at <Link to="/character-bios/CobraCommander">Cobra Commander</Link>, trying to prevent him from escaping on the jet sled. <Link to="/character-bios/CobraCommander">Cobra Commander</Link> shoots <Link to="/character-bios/Wade">Wade</Link>, killing him, and escapes on the jet sled (Issue #301).
          </p>
          <p>
            <Link to="/character-bios/Wade">Wade Collins</Link> is buried with full military honors at Arlington National Cemetery. Heather is present with her mother and <Link to="/character-bios/SeanCollins">Sean</Link>. General <Link to="/character-bios/Hawk">Hawk</Link> presents the folded U.S. flag to Mrs. Collins (Issue #302).
          </p>
        </section>

        <div className="profile-back-row">
          <Link to="/character-bios" className="btn">Back to Character Bios</Link>
        </div>

      </div>
    </main>
  );
};

export default HeatherCollins;