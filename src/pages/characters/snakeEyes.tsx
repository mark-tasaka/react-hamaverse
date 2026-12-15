import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Common.css';
import './css/CharacterProfile.css';

import snakeEyes1 from './img/snakeEyes/snakeEyes_1.png';
import snakeEyes2 from './img/snakeEyes/snakeEyes_2.png';
import snakeEyes3 from './img/snakeEyes/snakeEyes_3.png';
import snakeEyes4 from './img/snakeEyes/snakeEyes_4.png';
import snakeEyes5 from './img/snakeEyes/snakeEyes_5.png';
import snakeEyes6 from './img/snakeEyes/snakeEyes_6.png';
import snakeEyes7 from './img/snakeEyes/snakeEyes_7.png';
import snakeEyes8 from './img/snakeEyes/snakeEyes_8.png';
import snakeEyes9 from './img/snakeEyes/snakeEyes_9.png';
import snakeEyes10 from './img/snakeEyes/snakeEyes_10.png';
import snakeEyes11 from './img/snakeEyes/snakeEyes_11.png';
import snakeEyes12 from './img/snakeEyes/snakeEyes_12.png';
import snakeEyes13 from './img/snakeEyes/snakeEyes_13.png';
import snakeEyes14 from './img/snakeEyes/snakeEyes_14.png';
import snakeEyes15 from './img/snakeEyes/snakeEyes_15.png';
import snakeEyes16 from './img/snakeEyes/snakeEyes_16.png';
import snakeEyes17 from './img/snakeEyes/snakeEyes_17.png';
import snakeEyes18 from './img/snakeEyes/snakeEyes_18.png';
import snakeEyes19 from './img/snakeEyes/snakeEyes_19.png';
import snakeEyes20 from './img/snakeEyes/snakeEyes_20.png';
import snakeEyes21 from './img/snakeEyes/snakeEyes_21.png';
import snakeEyes22 from './img/snakeEyes/snakeEyes_22.png';
import snakeEyes23 from './img/snakeEyes/snakeEyes_23.png';
import snakeEyes24 from './img/snakeEyes/snakeEyes_24.png';
import snakeEyes25 from './img/snakeEyes/snakeEyes_25.png';
import snakeEyes26 from './img/snakeEyes/snakeEyes_26.png';
import snakeEyes27 from './img/snakeEyes/snakeEyes_27.png';
import snakeEyes28 from './img/snakeEyes/snakeEyes_28.png';
import snakeEyes29 from './img/snakeEyes/snakeEyes_29.png';
import snakeEyes30 from './img/snakeEyes/snakeEyes_30.png';
import snakeEyes31 from './img/snakeEyes/snakeEyes_31.png';

const SnakeEyes: React.FC = () => {
  return (
    <main className="character-profile-page">
      <div className="container">
        <h1 className="character-profile-title">Snake Eyes</h1>

        <p className="profile-intro">
          Snake Eyes is one of the original G.I. Joe members and a man of mystery. His real name and place of birth remain classified. As the series progresses, more of his story comes into focus: his service in the Vietnam War, the tragic car accident that claims the lives of his family, and his training with the Arashikage ninja clan in Japan. Along the way, we discover Snake Eyes' past is woven into the backstories of many other characters in the series, both Joes and Cobras alike.
        </p>

        <section className="profile-block">
          <h2 className="profile-block-title">Vietnam War: The Tet Offensive</h2>
          <img src={snakeEyes1} alt="Snake Eyes during the Tet Offensive" className="profile-block-img" />
          <p>
            At the start of the Tet Offensive (January 31, 1968), Snake Eyes, Thomas Arashikage (<Link to="/character-bios/StormShadow">Storm Shadow</Link>), and Lonzo Wilkinson (<Link to="/character-bios/Stalker">Stalker</Link>) are enroute to report to MACV-SOG in Saigon when a pair of Viet Cong on a scooter open fire on their jeep. Lonzo and Thomas are both wounded, and their driver, Cory Barnett, is killed. Snake Eyes pursues the attackers in the jeep, but the Viet Cong fire several rounds into the vehicle, causing it to crash. Snake Eyes continues the pursuit on foot, eventually tracking the two men to a warehouse.
          </p>
          <p>
            Inside, the Viet Cong find Baron Eugen DeCobray and his fifteen-year-old sister, Anastasia (the future <Link to="/character-bios/Baroness">Baroness</Link>), waiting for them. The Baron has traveled to Saigon on a humanitarian mission to check on medical supplies his organization provided. He asks Anastasia to wait in the office while he settles a business matter with the two men, then confronts them about the missing supplies.
          </p>
          <p>
            One of the Viet Cong, Mr. Tran, admits they sold the supplies on the black market in exchange for weapons and explosives. Tran then raises his AK-47 and opens fire on the Baron. At that moment, Snake Eyes is just outside on the ledge. Right after the Baron is shot, Snake Eyes bursts through the window and kills both attackers with his Colt .45.
          </p>
          <p>
            Anastasia opens the office door to find Snake Eyes standing over the bodies of her brother and the two Viet Cong. Believing he is responsible for killing the three men, she blames Snake Eyes for her brother's death (<Link to="/comic-issues/Issue94">Issue #94</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Vietnam War: Friendship with Tommy and the Picture of his sister</h2>
          <img src={snakeEyes2} alt="Snake Eyes' friendship with Tommy Arashikage" className="profile-block-img" />
          <p>
            In Vietnam, Snake Eyes forms a close bond with fellow LRRP member Tommy Arashikage. The two serve an entire tour together. Tommy speaks often about his uncle's business in Japan and expresses hope that Snake Eyes will join the firm after the war. Throughout his service, Snake Eyes carries a battered photo of his twin sister, Terri, as a good luck charm — he believes that as long as he keeps it with him, nothing bad will happen (<Link to="/comic-issues/Issue26">Issue #26</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Vietnam War: LRRP Patrol</h2>
          <img src={snakeEyes3} alt="Snake Eyes on an LRRP patrol" className="profile-block-img" />
          <p>
            During Snake Eyes' second tour, he is part of a six-man Long Range Reconnaissance Patrol (LRRP) led by <Link to="/character-bios/Stalker">Stalker</Link> (Lonzo Wilkinson) and including <Link to="/character-bios/StormShadow">Storm Shadow</Link> (Thomas Arashikage), <Link to="/character-bios/Wade">Wade Collins</Link>, Ramon Escobedo, and Dickie Saperstein. Collins is on point when the patrol walks into an encampment of NVA regulars. Collins is shot and believed killed. Outnumbered, the patrol retreats, but Escobedo is shot dead and Saperstein is killed instantly after stepping on a landmine. Only Snake Eyes, <Link to="/character-bios/Stalker">Stalker</Link>, and <Link to="/character-bios/StormShadow">Storm Shadow</Link> escape (Issue #155).
          </p>
          <p>
            At the LZ, the three come under heavy enemy fire as when the Huey arrives. Snake Eyes is hit, dropping the photo of his twin sister, Terri, as he falls. <Link to="/character-bios/StormShadow">Storm Shadow</Link> leaps from the Huey and runs through a hail of gunfire to retrieve his wounded friend. Once aboard, he uses his own wrist wraps to bandage Snake Eyes' injuries (<Link to="/comic-issues/Issue26">Issue #26</Link>) and employs the Arashikage Mindset to aid the healing process (Issue #108).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Returning Home from the War</h2>
          <img src={snakeEyes4} alt="Snake Eyes returning home from Vietnam" className="profile-block-img" />
          <p>
            When Snake Eyes returns to the States, no one is there to greet him at the airport. He waits for hours. Clayton Abernathy (<Link to="/character-bios/Hawk">Hawk</Link>), then a junior officer, arrives. <Link to="/character-bios/Hawk">Hawk</Link> informs him that his parents and twin sister have been killed in a car accident on their way to the airport — a stoned veteran driving erratically at high speed struck the family car. With nothing left for him in America, Snake Eyes travels to Japan to take Tommy Arashikage up on his offer (<Link to="/comic-issues/Issue26">Issue #26</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Japan: Arashikage Clan</h2>
          <img src={snakeEyes5} alt="Snake Eyes training with the Arashikage clan" className="profile-block-img" />
          <p>
            Snake Eyes travels to Japan to take Tommy up on his offer to join the family business — which turns out to be the Arashikage ninja clan. Over the next three years, Snake Eyes trains with the clan and attains a level of skill that earns him the Arashikage tattoo on his forearm. He also gains favored status in the eyes of the <Link to="/character-bios/HardMaster">Hard Master</Link>, the clan's leader, who intends to name Snake Eyes his heir over his own nephew, Thomas Arashikage (<Link to="/character-bios/StormShadow">Storm Shadow</Link>).
          </p>
          <p>
            One night, the <Link to="/character-bios/HardMaster">Hard Master</Link> is teaching Snake Eyes the "Blind Sword" form when Snake Eyes hears someone outside in the courtyard. The <Link to="/character-bios/HardMaster">Hard Master</Link> dismisses the presence as no threat and, to illustrate the "Chameleon's Mantle" technique, steps behind a screen and mimics Snake Eyes' breathing and heartbeat. At that moment, an arrow fired into the building kills the <Link to="/character-bios/HardMaster">Hard Master</Link> — an arrow that belongs to Tommy. Hearing the commotion, the Soft Master leaves his room and makes his way toward the building where the <Link to="/character-bios/HardMaster">Hard Master</Link> and Snake Eyes have been training. Along the way, he sees Tommy fleeing the courtyard. Tommy never returns (<Link to="/comic-issues/Issue26">Issue #26</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Recruitment to G.I. Joe</h2>
          <img src={snakeEyes6} alt="Snake Eyes recruited to G.I. Joe" className="profile-block-img" />
          <p>
            Colonel Clayton Abernathy (<Link to="/character-bios/Hawk">Hawk</Link>) is putting together the G.I. Joe team, and <Link to="/character-bios/Stalker">Stalker</Link> (Lonzo Wilkinson) recommends Snake Eyes for it. <Link to="/character-bios/Hawk">Hawk</Link> and <Link to="/character-bios/Stalker">Stalker</Link> learn that Snake Eyes is living in seclusion in the High Sierras and track him down to a remote cabin there, convincing him to join the team (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Meeting Scarlett</h2>
          <img src={snakeEyes7} alt="Snake Eyes meeting Scarlett" className="profile-block-img" />
          <p>
            Snake Eyes first meets <Link to="/character-bios/Scarlett">Scarlett</Link> (Shana O'Hara) when she is putting the G.I. Joe candidates through hand-to-hand combat training. <Link to="/character-bios/Scarlett">Scarlett</Link> easily defeats the other candidates, but when it comes to Snake Eyes' turn, he intentionally lets her win. <Link to="/character-bios/Scarlett">Scarlett</Link> recognizes this and is impressed by his self-control and the fact that he has nothing to prove — she finds herself fascinated by him.
          </p>
          <p>
            After practice, <Link to="/character-bios/Scarlett">Scarlett</Link> catches up with Snake Eyes as he is heading off post, and the two talk. She learns about his two tours in Vietnam, the photo of his twin sister that he carries with him, and the tragic loss of his family. The two end up riding the Staten Island Ferry together, growing close (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Helicopter Crash</h2>
          <img src={snakeEyes8} alt="The helicopter crash" className="profile-block-img" />
          <p>
            A few months after Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link>'s first encounter, Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, <Link to="/character-bios/Grunt">Grunt</Link>, and <Link to="/character-bios/RockRoll">Rock 'n Roll</Link> are on a hostage rescue mission in the Middle East. Lacking proper dust filters, the helicopter's engine stalls, and the pilot gives the order to jump. <Link to="/character-bios/Grunt">Grunt</Link> and <Link to="/character-bios/RockRoll">Rock 'n Roll</Link> jump clear, but one of the helicopter's doors slams shut, trapping <Link to="/character-bios/Scarlett">Scarlett</Link>'s web gear inside. Snake Eyes refuses to jump and instead stays behind to save her.
          </p>
          <p>
            The helicopter crashes into a second helicopter, and the impact sends burning aviation fuel spewing through the plexiglass door window, burning Snake Eyes' face and severing his vocal cords. <Link to="/character-bios/Scarlett">Scarlett</Link> is knocked unconscious in the crash. <Link to="/character-bios/RockRoll">Rock 'n Roll</Link> and <Link to="/character-bios/Grunt">Grunt</Link> run to the burning wreckage and find a horribly burned Snake Eyes carrying an unconscious <Link to="/character-bios/Scarlett">Scarlett</Link> to safety.
          </p>
          <p>
            Snake Eyes spends the next six months in the hospital. He could have left the service with full disability benefits; instead, he chooses to remain on the team (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Dr. Venom's Brainwave Scanner</h2>
          <img src={snakeEyes9} alt="Snake Eyes hooked to Dr. Venom's Brainwave Scanner" className="profile-block-img" />
          <p>
            Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and <Link to="/character-bios/Zap">Zap</Link> are captured while investigating a suspected Cobra stronghold in Manhattan. Knocked unconscious with sleeping gas, they awaken in the Cobra town of Springfield. <Link to="/character-bios/Scarlett">Scarlett</Link> and <Link to="/character-bios/Zap">Zap</Link> wake up in a prison cell, while Snake Eyes wakes up in <Link to="/character-bios/Venom">Dr. Venom</Link>'s laboratory, hooked up to the Brainwave Scanner.
          </p>
          <p>
            <Link to="/character-bios/Venom">Dr. Venom</Link> uses the scanner to learn the location of the G.I. Joe secret base, and in the process, it collects and stores Snake Eyes' memories (memories that Dr. Mindbender will later use to create his Snake Eyes clone). Snake Eyes draws on his ninja training to slow his heartbeat and breathing to the semblance of death. Believing him dead, <Link to="/character-bios/Venom">Dr. Venom</Link> and his assistant unhook Snake Eyes from the scanner — at which point Snake Eyes attacks, knocking both out.
          </p>
          <p>
            Snake Eyes makes his way out of the lab to the video arcade located above, where he runs into <Link to="/character-bios/Scarlett">Scarlett</Link> and <Link to="/character-bios/Zap">Zap</Link>, who have made their own escape with the help of a youth named <Link to="/character-bios/Billy">Billy</Link>. The trio hijacks the aircraft that had brought them to Springfield and flies back to New York, where they catch a bus to their base on Staten Island (Issue #10).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Encountering Storm Shadow as a Cobra Agent</h2>
          <img src={snakeEyes10} alt="Snake Eyes encountering Storm Shadow as a Cobra agent" className="profile-block-img" />
          <p>
            Snake Eyes' first encounter with his sword brother, Thomas Arashikage (<Link to="/character-bios/StormShadow">Storm Shadow</Link>), takes place at the Silent Castle, a Cobra stronghold in the Trans-Carpathian Mountains. <Link to="/character-bios/StormShadow">Storm Shadow</Link> is in the service of Cobra, and shortly after he arrives at the Silent Castle with a captured <Link to="/character-bios/Scarlett">Scarlett</Link>, Snake Eyes parachutes from a C-130 to infiltrate the castle. Meanwhile, <Link to="/character-bios/Scarlett">Scarlett</Link> manages to break free and commandeers a Cobra C.L.A.W. (Covert Light Aerial Weapon, a Cobra winged jet pack).
          </p>
          <p>
            Snake Eyes is confronted by <Link to="/character-bios/StormShadow">Storm Shadow</Link> and his three Red Ninja underlings. He defeats the Red Ninja and battles <Link to="/character-bios/StormShadow">Storm Shadow</Link>. When <Link to="/character-bios/Scarlett">Scarlett</Link> arrives mounted on the C.L.A.W., <Link to="/character-bios/StormShadow">Storm Shadow</Link> hurls his sword at her, but Snake Eyes catches it with his bare hands. The two then fly off together (<Link to="/comic-issues/Issue21">Issue #21</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Learning the Truth from Storm Shadow</h2>
          <img src={snakeEyes11} alt="Snake Eyes learning the truth from Storm Shadow" className="profile-block-img" />
          <p>
            During Snake Eyes' visit with the Soft Master at the Comidas Chinas café in New York City (which the Soft Master owns), <Link to="/character-bios/StormShadow">Storm Shadow</Link> steals the arrow that had killed the <Link to="/character-bios/HardMaster">Hard Master</Link> — an arrow the Soft Master had kept over the years. Snake Eyes pursues <Link to="/character-bios/StormShadow">Storm Shadow</Link> to the top of a moving train, and the two battle. With his back turned away from the direction the train is traveling, <Link to="/character-bios/StormShadow">Storm Shadow</Link> fails to notice an upcoming tunnel. Snake Eyes drops his weapon and leaps down between the train cars, prompting <Link to="/character-bios/StormShadow">Storm Shadow</Link> to follow — an action that ends up saving <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s life.
          </p>
          <p>
            Between the cars, <Link to="/character-bios/StormShadow">Storm Shadow</Link> drops his weapon and tells Snake Eyes he did not kill his uncle, the <Link to="/character-bios/HardMaster">Hard Master</Link>. Earlier that day, he explains, he shot a squirrel with his bow, but when he went to retrieve the arrow, both the squirrel and the arrow were gone. <Link to="/character-bios/StormShadow">Storm Shadow</Link> says he saw the real assassin — the one who shot the <Link to="/character-bios/HardMaster">Hard Master</Link> with that same arrow — escape aboard a Cobra helicopter, and that he joined Cobra's ranks to track down his uncle's killer. <Link to="/character-bios/StormShadow">Storm Shadow</Link> then departs (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Wade Collins Survived Vietnam</h2>
          <img src={snakeEyes12} alt="Snake Eyes discovering Wade Collins survived Vietnam" className="profile-block-img" />
          <p>
            Snake Eyes and <Link to="/character-bios/Stalker">Stalker</Link> are at the Vietnam Memorial in Washington, using the directory of names to find the location of <Link to="/character-bios/Wade">Wade Collins</Link>' name on the wall, when they discover his name is not listed. Just then, the pair are confronted by a man with a pistol raised, who claims that <Link to="/character-bios/Wade">Wade Collins</Link> is not dead — that Cobra has given him a new face, a new name, and a new life (Issue #42).
          </p>
          <p>
            The man claims he is <Link to="/character-bios/Wade">Wade Collins</Link>, and that Cobra plastic surgeons gave him a new face. Wade says he never died in Vietnam; instead, he was wounded and captured by the NVA (North Vietnamese Army). Wade spends the next two years rotting away in a POW camp under horrible conditions.
          </p>
          <p>
            When the war ends, he returns to the States, where he is spat on at the airport and called a baby killer. His wife doesn't even have the decency to tell him about the divorce herself — she sends her lawyer instead. Unable to find employment, as employers are reluctant to hire Vietnam War veterans, Wade begins wandering the country.
          </p>
          <p>
            One day, he comes across a Cobra recruitment poster in a small town. Wade joins the organization and works his way up through the ranks. When the Crimson Guard is formed, he is one of the first to join. He undergoes plastic surgery to match the others in his series (the Fred series).
          </p>
          <p>
            <Link to="/character-bios/Stalker">Stalker</Link> and Snake Eyes convince Wade that Cobra is using him. The three drive back to Staten Island, where Wade meets his adoptive family and convinces them to flee Cobra with him to start a new life (Issue #43).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Rescue Mission in Borovia</h2>
          <img src={snakeEyes13} alt="Snake Eyes' rescue mission in Borovia" className="profile-block-img" />
          <p>
            <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/QuickKick">Quick Kick</Link>, Snow Job, and Outback are sent on an undercover mission to the People's Democratic Republic of Borovia (a Communist state), disguised as trade emissaries. The mission goes south: <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/QuickKick">Quick Kick</Link>, and Snow Job are captured, while Outback escapes (Outback wants to stay and fight, but <Link to="/character-bios/Stalker">Stalker</Link> orders him to escape). The U.S. State Department denies any connection to the three captive Joes, and as a result, the G.I. Joes are denied a rescue mission (Issue #61).
          </p>
          <p>
            Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, <Link to="/character-bios/Flint">Flint</Link>, and <Link to="/character-bios/LadyJay">Lady Jaye</Link> are vacationing in Grenada when they encounter a blind man walking down the road. The blind man asks for help reaching the airfield in time to meet his daughter, and Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> agree to guide him through a shortcut across a field of tall grass, while <Link to="/character-bios/LadyJay">Lady Jaye</Link> and <Link to="/character-bios/Flint">Flint</Link> remain on the road.
          </p>
          <p>
            <Link to="/character-bios/Flint">Flint</Link> finds himself wondering where he has seen that field before — then realizes he has seen news articles identifying it as a minefield. Just after uncovering a "Danger: Mines" sign buried in the grass, an explosion goes off. It appears that Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and the blind man have been killed in the blast. The blind man, however, turns out to be the <Link to="/character-bios/BlindMaster">Blind Master</Link>, who has helped Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> fake their deaths so they can travel to Borovia to rescue <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/QuickKick">Quick Kick</Link>, and Snow Job (Issue #63).
          </p>
          <p>
            Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and the <Link to="/character-bios/BlindMaster">Blind Master</Link> first travel to France (Issue #64), then on to Borovia, where they join a circus troupe (Issue #65). The troupe is led by the <Link to="/character-bios/WhiteClown">White Clown</Link>, whose lover, <Link to="/character-bios/Magda">Madga</Link>, is locked away in a Borovian gulag for criticizing the government. Assisting the <Link to="/character-bios/WhiteClown">White Clown</Link> is the dwarf <Link to="/character-bios/Orlovsky">Orlovsky</Link>.
          </p>
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link>, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/Billy">Billy</Link> later arrive and join up with Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and the <Link to="/character-bios/BlindMaster">Blind Master</Link>. Together, the six raid the gulag, kill the guards, and free all the prisoners, including <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/QuickKick">Quick Kick</Link>, and Snow Job. As the Joes approach the river bordering Borovia, they encounter the <Link to="/character-bios/WhiteClown">White Clown</Link> and <Link to="/character-bios/Orlovsky">Orlovsky</Link>, who have the circus cannon hauled behind his car. The <Link to="/character-bios/WhiteClown">White Clown</Link> fires the Joes from the cannon, launching them safely into the river, where they swim to the other side (Issue #66).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Watching Over Storm Shadow in the High Sierras</h2>
          <img src={snakeEyes24} alt="Snake Eyes and the Joes are ambushed by the Red Ninja" className="profile-block-img" />
          <p>
            In the aftermath of <Link to="/character-bios/Zartan">Zartan</Link>'s attack in San Francisco (Issue #85), <Link to="/character-bios/Jinx">Jinx</Link> believes he will launch further attacks on <Link to="/character-bios/StormShadow">Storm Shadow</Link>. Snake Eyes, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/Scarlett">Scarlett</Link> stay in the High Sierras, keeping watch over <Link to="/character-bios/StormShadow">Storm Shadow</Link>. One night, as Snake Eyes sits around a campfire with <Link to="/character-bios/Jinx">Jinx</Link> and <Link to="/character-bios/Scarlett">Scarlett</Link>, an arrow is fired into a nearby log. They douse the fire, and a wounded <Link to="/character-bios/Timber">Timber</Link> returns with a torn scrap of a Red Ninja's outfit in his mouth. <Link to="/character-bios/StormShadow">Storm Shadow</Link> believes <Link to="/character-bios/Zartan">Zartan</Link> is ready to meet him and tells Snake Eyes, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/Scarlett">Scarlett</Link> to wait behind. <Link to="/character-bios/StormShadow">Storm Shadow</Link> departs for the waterfall, though it is not <Link to="/character-bios/Zartan">Zartan</Link> waiting for him there, but the Red Ninja driver he had struck with the arrow (Issue #90).
          </p>
          <p>
            Snake Eyes, <Link to="/character-bios/Jinx">Jinx</Link>, <Link to="/character-bios/Scarlett">Scarlett</Link>, and <Link to="/character-bios/Timber">Timber</Link> are surrounded by Red Ninja while <Link to="/character-bios/StormShadow">Storm Shadow</Link> confronts their leader. The Red Ninja reveal the Arashikage tattoo on their right forearms and say they have come to set things right. A battle ensues. With only three Red Ninja remaining, <Link to="/character-bios/Jinx">Jinx</Link> and <Link to="/character-bios/Scarlett">Scarlett</Link> have suffered injuries that prevent them from continuing to fight. Snake Eyes and <Link to="/character-bios/Timber">Timber</Link> kill the remaining three. <Link to="/character-bios/Jinx">Jinx</Link> spots <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s body drifting down the river, and Snake Eyes and <Link to="/character-bios/Timber">Timber</Link> jump in and retrieve the injured <Link to="/character-bios/StormShadow">Storm Shadow</Link> (Issue #91).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Reconstructive Surgery and the Baroness' Revenge</h2>
          <img src={snakeEyes14} alt="Snake Eyes and the Baroness' revenge plot" className="profile-block-img" />
          <p>
            Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> travel to the Bern Institute of Reconstructive Surgery in Switzerland, where Snake Eyes is to undergo surgery to restore his face. <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link>, who had reconstructed the <Link to="/character-bios/Baroness">Baroness</Link>' face years earlier, contacts her about the situation. The <Link to="/character-bios/Baroness">Baroness</Link>, who falsely believes Snake Eyes killed her brother in Saigon during the Tet Offensive, makes plans to capture Snake Eyes while he is under the knife (<Link to="/comic-issues/Issue93">Issue #93</Link>).
          </p>
          <p>
            At the hospital, <Link to="/character-bios/Scarlett">Scarlett</Link> receives a call from <Link to="/character-bios/Hawk">Hawk</Link>, who has just learned of the plot between the <Link to="/character-bios/Baroness">Baroness</Link> and <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link>. <Link to="/character-bios/Scarlett">Scarlett</Link> breaks into the operating room, ties up <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link> and his assistants, places the unconscious Snake Eyes in a wheelchair, and makes her way out of the surgery room. Just then, the <Link to="/character-bios/Baroness">Baroness</Link> arrives with a group of Vipers.
          </p>
          <p>
            One of the Vipers shoots <Link to="/character-bios/Scarlett">Scarlett</Link> in the arm. The <Link to="/character-bios/Baroness">Baroness</Link> then stands over the wounded <Link to="/character-bios/Scarlett">Scarlett</Link> and shoots her point-blank in the head before taking the unconscious Snake Eyes to the Cobra Consulate in New York (<Link to="/comic-issues/Issue94">Issue #94</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Escape from the Cobra Consulate</h2>
          <img src={snakeEyes23} alt="Snake Eyes escapes the Cobra Consulate" className="profile-block-img" />
          <p>
            Snake Eyes is taken to the Consulate's subbasement, where he is met by the Paine Brothers, a trio of torturers, and chained to the wall. The <Link to="/character-bios/Baroness">Baroness</Link> tells the now conscious Snake Eyes she has killed his beloved <Link to="/character-bios/Scarlett">Scarlett</Link> and will have him tortured to death for the murder of her brother. Just then, a Tele-Viper informs her that Destro will be arriving by helicopter on the Consulate's roof, and she departs to meet him.
          </p>
          <p>
            Using his ability to slow his heart rate and breathing, Snake Eyes feigns death. One of the Paine Brothers, carrying a hot fire poker, approaches him, believing he has died. Snake Eyes kicks the Paine Brother, seizes the poker, and uses it to break his chains free from the wall. Now free, he battles and kills the Paine Brothers, taking their weapons and uniforms, which become his new outfit.
          </p>
          <p>
            Snake Eyes then makes his way up to the second sublevel and fills a duffle bag with explosives. He strategically plants them throughout the lower levels, triggering explosions that render the level below him impassable. Most of the Consulate's occupants flee, save for a mixed platoon of Vipers and the <Link to="/character-bios/Baroness">Baroness</Link> herself. Snake Eyes then proceeds upward to confront them (<Link to="/comic-issues/Issue95">Issue #95</Link>).
          </p>
          <p>
            Outside the Consulate, at a newsstand, <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and <Link to="/character-bios/Wade">Wade Collins</Link> keep watch. <Link to="/character-bios/StormShadow">Storm Shadow</Link> uses his ninja abilities to scale the Consulate's walls to reach Snake Eyes. Meanwhile, the <Link to="/character-bios/Baroness">Baroness</Link> and the surviving Vipers barricade themselves in the penthouse. Snake Eyes, disguised as one of the Vipers, waits inside as <Link to="/character-bios/StormShadow">Storm Shadow</Link> approaches from the other side of the penthouse door. A Heat Viper fires a missile that blows the barricade open; <Link to="/character-bios/StormShadow">Storm Shadow</Link> dodges the blast and enters, searching for Snake Eyes. Snake Eyes then reveals himself, and the sword brothers square off as the penthouse begins to collapse around them.
          </p>
          <p>
            The Vipers are thrown to their deaths as the floor gives way. The <Link to="/character-bios/Baroness">Baroness</Link> is about to fall as well, when Snake Eyes catches her hand. Shocked that he would save her, she draws her pistol with her free hand and points it at him, vowing she will still have her revenge. At that moment, Destro arrives in the crew compartment of a Cobra helicopter.
          </p>
          <p>
            Destro tells the <Link to="/character-bios/Baroness">Baroness</Link> that Snake Eyes did not kill her brother. He reveals that he was in Saigon with his father, the previous Destro, investigating the murder, and explains that Eugen DeCobray was wearing a bulletproof vest. It was the AK-47 rounds themselves that killed him.
          </p>
          <p>
            Overcome with guilt, the <Link to="/character-bios/Baroness">Baroness</Link> strikes Snake Eyes' hand, breaking his grip on her. <Link to="/character-bios/StormShadow">Storm Shadow</Link> catches her before she can fall to her death, and together, he and Snake Eyes help her toward Destro's helicopter. As Destro reaches out for Snake Eyes, the floor beneath Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> gives way.
          </p>
          <p>
            Fortunately, a Tomahawk helicopter is nearby. Lift Ticket employs a barrel-roll maneuver, which catches Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> as they fall. Aboard the Tomahawk, Snake Eyes finds Doc tending to a comatose <Link to="/character-bios/Scarlett">Scarlett</Link>. It turns out the bullet did not kill her after all, though she remains in a coma with an uncertain prognosis (<Link to="/comic-issues/Issue96">Issue #96</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Scarlett in a Coma</h2>
          <img src={snakeEyes15} alt="Scarlett in a coma" className="profile-block-img" />
          <p>
            <Link to="/character-bios/Scarlett">Scarlett</Link> is taken to Midtown Hospital in New York. The doctors do not know when, if ever, she will come out of her coma — or whether she will be able to live a normal life again if she does (Issue #97).
          </p>
          <p>
            Time passes. Snake Eyes stays by her side, while <Link to="/character-bios/StormShadow">Storm Shadow</Link> remains at the hospital to support his friend. One day, <Link to="/character-bios/Scarlett">Scarlett</Link>'s sister, <Link to="/character-bios/Sioban">Sioban</Link> O'Hara, an attorney-at-law, arrives with a court order to terminate her life-support systems (Issue #101). <Link to="/character-bios/Sioban">Sioban</Link> tries to prevent Snake Eyes from entering <Link to="/character-bios/Scarlett">Scarlett</Link>'s room, but he pushes her aside, enters the room, kneels beside <Link to="/character-bios/Scarlett">Scarlett</Link>, and says her name (Issue #102).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">The Mission to Rescue George Strawhacker</h2>
          <img src={snakeEyes16} alt="The mission to rescue George Strawhacker" className="profile-block-img" />
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link> wants to give his friend a mission to take his mind off the upcoming termination of <Link to="/character-bios/Scarlett">Scarlett</Link>'s life support. He steals the George Strawhacker file from the vault at Fort Leonard. Strawhacker, an agent of an unnamed American intelligence agency, is the fiancé of Snake Eyes' late twin sister and is being held prisoner in a Borovian gulag. <Link to="/character-bios/StormShadow">Storm Shadow</Link> believes that a mission to rescue someone so dear to Snake Eyes will help him heal, so he infiltrates the Jugglers' chamber inside the Pentagon and threatens them into authorizing the mission.
          </p>
          <p>
            Snake Eyes, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and <Link to="/character-bios/Stalker">Stalker</Link> board a B-2 stealth bomber that flies over Borovian airspace. Just before Snake Eyes makes his HALO jump, <Link to="/character-bios/StormShadow">Storm Shadow</Link> uses the Arashikage Mindset to turn him into an uncaring killing machine, capable of completing the mission without distraction. As Snake Eyes descends toward the ground, <Link to="/character-bios/Scarlett">Scarlett</Link> awakes from her coma, asking for him (Issue #103).
          </p>
          <p>
            Borovia is in a state of political turmoil: the Marxist-Leninist government is being overthrown, and an ethnic cleansing of the Lower Borovians is underway. Snake Eyes lands on the roof of a government building occupied by Lower Borovian soldiers who are firing on the crowds below. He breaks through a window, kills the soldiers, and throws their bodies out into the street; this rallies the masses outside, who storm the building in search of the masked stranger.
          </p>
          <p>
            Snake Eyes then makes his way to the headquarters of the Security Police, a building surrounded by crowds of Upper Borovians seeking to overthrow the government — among them the <Link to="/character-bios/WhiteClown">White Clown</Link> and <Link to="/character-bios/Orlovsky">Orlovsky</Link> the dwarf. Snake Eyes rushes the building, leaping through a hail of gunfire. The <Link to="/character-bios/WhiteClown">White Clown</Link> recognizes Snake Eyes by his acrobatic style, and he and <Link to="/character-bios/Orlovsky">Orlovsky</Link> follow him inside. Shortly after, the crowd surges forward and storms the building.
          </p>
          <p>
            Inside, Snake Eyes searches the records room until he finds Strawhacker's file. Looking over his shoulder, the <Link to="/character-bios/WhiteClown">White Clown</Link> sees that Strawhacker is being held in a secret security block beneath Gulag 23 — the same place where his beloved <Link to="/character-bios/Magda">Madga</Link> is imprisoned.
          </p>
          <p>
            As Snake Eyes leaves the building, a young girl named <Link to="/character-bios/Marina">Marina</Link> runs up to him, pleading that the mob is about to execute her father for being an Upper Borovian. Snake Eyes ignores her pleas, and the mob shoots her father in the street. The <Link to="/character-bios/WhiteClown">White Clown</Link> notices how much Snake Eyes has changed. He and <Link to="/character-bios/Orlovsky">Orlovsky</Link> then drive Snake Eyes to Gulag 23 (Issue #104).
          </p>
          <p>
            Outside Gulag 23, a mob has gathered, made up of people whose family members are imprisoned inside. Snake Eyes storms the gulag, killing the guards on the surface before descending into the sewers. The <Link to="/character-bios/WhiteClown">White Clown</Link> and <Link to="/character-bios/Orlovsky">Orlovsky</Link> soon follow.
          </p>
          <p>
            In the sewers, Snake Eyes comes across a group of guards fleeing with Strawhacker and <Link to="/character-bios/Magda">Madga</Link>. He dispatches the guards and frees the two prisoners. Strawhacker recognizes Snake Eyes despite his mask, and the <Link to="/character-bios/WhiteClown">White Clown</Link> embraces <Link to="/character-bios/Magda">Madga</Link>.
          </p>
          <p>
            When they return to the surface and rejoin the mob surrounding the gulag, <Link to="/character-bios/Magda">Madga</Link> is horrified to see that the revolution has given rise to ethnic cleansing. <Link to="/character-bios/Marina">Marina</Link> and several other Upper Borovians are being led into the crowd to be killed. <Link to="/character-bios/Marina">Marina</Link> spots Snake Eyes and tells the crowd he is no hero — he let her father be executed. The mob's leader, <Link to="/character-bios/Metz">Metz</Link>, pistol-whips <Link to="/character-bios/Marina">Marina</Link> and points his gun at her, calling her subhuman.
          </p>
          <p>
            Strawhacker strikes <Link to="/character-bios/Metz">Metz</Link>, knocking him to the ground, and tells him he is no different from the regime they just overthrew. <Link to="/character-bios/Metz">Metz</Link> shoots and kills Strawhacker — and the shock of it breaks the Arashikage Mindset's hold over Snake Eyes. Snake Eyes raises his gun toward <Link to="/character-bios/Metz">Metz</Link>. The mob sides with Snake Eyes and beats <Link to="/character-bios/Metz">Metz</Link>.
          </p>
          <p>
            As the mob prepares to hang <Link to="/character-bios/Metz">Metz</Link>, <Link to="/character-bios/Marina">Marina</Link> begs Snake Eyes to save him, insisting that even if <Link to="/character-bios/Metz">Metz</Link> is a bad man, they can't let him be hanged. Just as the noose tightens, Snake Eyes shoots the rope, saving <Link to="/character-bios/Metz">Metz</Link>'s life. Snake Eyes then departs Borovia together with <Link to="/character-bios/Marina">Marina</Link> (Issue #106). In America, <Link to="/character-bios/Marina">Marina</Link> is adopted by the Collins family, becoming Sean and <Link to="/character-bios/HeatherCollins">Heather</Link>'s sister (Issue #108).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Letter to Sean Collins</h2>
          <img src={snakeEyes17} alt="Snake Eyes' letter to Sean Collins" className="profile-block-img" />
          <p>
            On the day the Pit is being deactivated and the G.I. Joe team disbanded, Snake Eyes receives a letter from <Link to="/character-bios/SeanCollins">Sean Collins</Link>, <Link to="/character-bios/Wade">Wade Collins</Link>' adopted son. Sean is turning seventeen in a month and wants his adoptive father to sign his enlistment papers so he can join the Army. Wade tells Sean he wants him to write to Snake Eyes first, before making his decision.
          </p>
          <p>
            Snake Eyes gives Sean a heartfelt and honest reply. He says there is no honor or glory in the occupation of a soldier and tells Sean about the other LRRP members he and Wade had served with. Ramon Escobedo had re-upped for a second tour to keep his younger brother from being sent to 'Nam. Dickie Saperstein had re-upped for a second tour to pay for his father's heart surgery. Dickie's dad died on the operating table. Both Ramon and Dickie died the same day Wade was taken captive.
          </p>
          <p>
            Snake Eyes explains that <Link to="/character-bios/Stalker">Stalker</Link> had joined the Army to escape the mean streets of Detroit, which had already claimed the lives of his two older brothers. <Link to="/character-bios/Stalker">Stalker</Link> never told his mother he was serving in Vietnam; instead, he had a cousin stationed in Germany reroute his letters, so that his mother believed he was stationed there instead.
          </p>
          <p>
            Snake Eyes then speaks of returning home from the war — there were no welcome parties or parades; he was spat on and called a baby killer. In the end, he tells Sean he has no regrets about being a soldier, as he'd had the privilege of serving alongside men and women he could depend on utterly. He closes by writing that bearing arms for the Constitution "is not a profession per se, it is a trust" (Issue #155).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">G.I. Joe Reactivate: Attack in the High Sierras</h2>
          <img src={snakeEyes18} alt="Attack in the High Sierras" className="profile-block-img" />
          <p>
            Following the disbandment of G.I. Joe, Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> retire to his cabin in the High Sierras. Cobra's nefarious activities continue. An undisclosed amount of time passes. <Link to="/character-bios/Duke">Duke</Link> travels to the High Sierras to find them.
          </p>
          <p>
            While <Link to="/character-bios/Scarlett">Scarlett</Link> is in town, Red Ninja attack the cabin. Snake Eyes sets the cabin on fire, thwarting the Red Ninja's night vision and burning those still inside. As he battles the three remaining Red Ninja outside, <Link to="/character-bios/Scarlett">Scarlett</Link> and <Link to="/character-bios/Duke">Duke</Link> arrive. <Link to="/character-bios/Timber">Timber</Link> shows up shortly afterward, carrying a sniper rifle in his teeth, claiming the life of the last Red Ninja.
          </p>
          <p>
            On their way to the cabin, <Link to="/character-bios/Duke">Duke</Link> tells <Link to="/character-bios/Scarlett">Scarlett</Link>, "Anabasis is a go" — indicating that G.I. Joe is reactivated (Issue #156).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">The Brainwave Scanner at the Silent Castle</h2>
          <img src={snakeEyes25} alt="Snake Eyes is brainwashed at the Silent Castle" className="profile-block-img" />
          <p>
            With the code phrase "Anabasis is a go," Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link>'s first mission with the reactivated G.I. Joe team is to infiltrate the Silent Castle. The mission is led by <Link to="/character-bios/Duke">Duke</Link>, and the other members of the team are <Link to="/character-bios/RockRoll">Rock 'n Roll</Link>, <Link to="/character-bios/Roadblock">Roadblock</Link>, Mainframe, and <Link to="/character-bios/Stalker">Stalker</Link>.
          </p>
          <p>
            Outfitted with scuba gear, Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> infiltrate the castle through the storm drain system while the others launch a main assault. Shortly after entering the castle, the pair are confronted by Snake Eyes' sword brother, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, who has been brainwashed by the Brainwave Scanner to be a servant of Cobra. A battle ensues. <Link to="/character-bios/StormShadow">Storm Shadow</Link> stabs Snake Eyes through the thigh with his sword, and Snake Eyes knocks <Link to="/character-bios/StormShadow">Storm Shadow</Link> unconscious with a non-lethal strike to the head.
          </p>
          <p>
            <Link to="/character-bios/Scarlett">Scarlett</Link> patches Snake Eyes' wound and carries him over her shoulder so that they can complete their mission (Issue #158). Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> reach the inner chamber, where they confront Cobra's inner circle: a battle-armored <Link to="/character-bios/CobraCommander">Cobra Commander</Link>, Destro, Dr. Mindbender, and a brainwashed <Link to="/character-bios/Billy">Billy</Link> and <Link to="/character-bios/Baroness">Baroness</Link>. A battle ensues. Snake Eyes removes and destroys the helmet of <Link to="/character-bios/CobraCommander">Cobra Commander</Link>'s battle armor, disabling the armor.
          </p>
          <p>
            Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> disengage and head toward <Link to="/character-bios/Duke">Duke</Link>'s position. They run into a wave of B.A.T.s. <Link to="/character-bios/StormShadow">Storm Shadow</Link>, now free from the effects of the Brainwave Scanner, arrives to help. The B.A.T.s come between Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link>. <Link to="/character-bios/StormShadow">Storm Shadow</Link> destroys several B.A.T.s and grabs <Link to="/character-bios/Scarlett">Scarlett</Link> as <Link to="/character-bios/Billy">Billy</Link>, the <Link to="/character-bios/Baroness">Baroness</Link>, and Dr. Mindbender overpower the injured Snake Eyes. <Link to="/character-bios/StormShadow">Storm Shadow</Link> carries <Link to="/character-bios/Scarlett">Scarlett</Link> as he jumps out of the castle's window with her (Issue #159).
          </p>
          <p>
            Snake Eyes is subjected to the Brainwave Scanner and becomes a loyal Cobra agent. Meanwhile, <Link to="/character-bios/StormShadow">Storm Shadow</Link> takes <Link to="/character-bios/Scarlett">Scarlett</Link> to the Borovian International Airport, where he surrenders to <Link to="/character-bios/Duke">Duke</Link>. <Link to="/character-bios/Scarlett">Scarlett</Link> tells <Link to="/character-bios/Duke">Duke</Link> that <Link to="/character-bios/StormShadow">Storm Shadow</Link> claims the Brainwave Scanner programming has worn off and he is no longer under the control of Cobra (Issue #160).
          </p>
          <p>
            The Joes take <Link to="/character-bios/StormShadow">Storm Shadow</Link> to the Pit III, where he is held in custody as a prisoner. The Joes soon discover they cannot contain an Arashikage ninja, as <Link to="/character-bios/StormShadow">Storm Shadow</Link> displays that he has free range of the facility (Issue #161). One night, <Link to="/character-bios/StormShadow">Storm Shadow</Link> escapes the Pit through the water pipe, arriving at the water tower. He is determined to free Snake Eyes from the effects of the Brainwave Scanner.
          </p>
          <p>
            When <Link to="/character-bios/StormShadow">Storm Shadow</Link> passes the outer fence, he is confronted by <Link to="/character-bios/Scarlett">Scarlett</Link> and Spirit. <Link to="/character-bios/Scarlett">Scarlett</Link> knows <Link to="/character-bios/StormShadow">Storm Shadow</Link> is seeking to find and free Snake Eyes from the effects of the Brainwave Scanner. She tells him, "You find him and you need help on extraction, you call me, you understand?" Spirit tosses <Link to="/character-bios/StormShadow">Storm Shadow</Link> a backpack and tells him it contains a change of clothes and cash, which the Joes pooled together (Issue #163).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Freed by His Sword Brother</h2>
          <img src={snakeEyes26} alt="Snake Eyes is freed from the Brainwave Scanner by Storm Shadow" className="profile-block-img" />
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link> waits for Snake Eyes at his secret Manhattan water tower lair. A Cobra helicopter carrying the brainwashed Snake Eyes and <Link to="/character-bios/Billy">Billy</Link> arrives. <Link to="/character-bios/StormShadow">Storm Shadow</Link> throws his sword into the rotor blades, causing the helicopter to crash. Snake Eyes and <Link to="/character-bios/Billy">Billy</Link> jump free. Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> battle. As the two fall from the rooftop as a result of the helicopter crashing into it, <Link to="/character-bios/StormShadow">Storm Shadow</Link> uses the Arashikage mindset on Snake Eyes, breaking him free from the effects of the Brainwave Scanner.
          </p>
          <p>
            When the two land safely on the ground, they are now allies. Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> walk away together. Their next mission is to break <Link to="/character-bios/Billy">Billy</Link> free from the Brainwave Scanner (Issue #164).
          </p>
          <p>
            Prior to his death, <Link to="/character-bios/Venom">Dr. Venom</Link> inserted his consciousness into the Brainwave Scanner. During the time between the disbanding and reactivation of G.I. Joe, <Link to="/character-bios/Venom">Dr. Venom</Link>'s consciousness took over the brainwashed <Link to="/character-bios/Billy">Billy</Link>.
          </p>
          <p>
            Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> travel up the Manhattan high rise where <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s water tower base is located. They find <Link to="/character-bios/Billy">Billy</Link> hanging onto the Cobra helicopter that crashed into the high rise. Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> confront <Link to="/character-bios/Billy">Billy</Link>, and a battle ensues. Snake Eyes knocks <Link to="/character-bios/Billy">Billy</Link> unconscious.
          </p>
          <p>
            That night, Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> take <Link to="/character-bios/Billy">Billy</Link> to Broca Beach. They infiltrate the Wax Museum and enter Dr. Mindbender's lab below. There, they hook <Link to="/character-bios/Billy">Billy</Link> up to the Brainwave Scanner. Inside the scanner, Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> take <Link to="/character-bios/Venom">Dr. Venom</Link>'s avatar to the attic, where the spirit of <Link to="/character-bios/Kwinn">Kwinn</Link> takes him away. <Link to="/character-bios/Billy">Billy</Link> is freed from <Link to="/character-bios/Venom">Dr. Venom</Link>'s control and the effects of the Brainwave Scanner (Issue #165).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">The Russian Arashikage and the Death of Billy</h2>
          <img src={snakeEyes31} alt="The Russian Arashikage Dojo and the Blue Ninja attack" className="profile-block-img" />
          <p>
            Snake Eyes, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and <Link to="/character-bios/Billy">Billy</Link> discover a dojo in the Brighton Beach neighborhood of Brooklyn, featuring the Arashikage hexagram on the window and the words "Arashikage Dojo" in Russian. The three enter the dojo. They learn the dojo is a Russian offshoot of the Arashikage Clan, developed in the Vladivostok gulag in the later part of the war (Issue #169).
          </p>
          <p>
            Snake Eyes is present as <Link to="/character-bios/StormShadow">Storm Shadow</Link> speaks with the Master of the Russian Dojo and learns the history behind the dojo. The <Link to="/character-bios/HardMaster">Hard Master</Link>'s oldest brother, the Middle Master, was on a secret mission during the war, masquerading as a Siberian Hunter. He was wounded, captured, and imprisoned in the Vladivostok gulag. <Link to="/character-bios/StormShadow">Storm Shadow</Link> tells the Master he was told his uncle died in the war. The Master explains that in the gulag, the Middle Master defeated a massive tattooed prisoner who tried to take his bread, which impressed the other prisoners. The Middle Master began training the prisoners in Arashikage ninjitsu, and the tattooed giant became his first acolyte, which is how the Russian Arashikage Clan was born. The Middle Master trained the prisoners for twenty years, until his death, and was buried in the gulag. When the gulag closed, the tattooed giant returned to Moscow and established the Russian Arashikage Clan. The Master explains that the tattooed giant was his father, and that he brought the teaching of the Russian Arashikage Clan to Brooklyn twenty years ago (Issue #170).
          </p>
          <p>
            The Russian Master explains there was a schism within the Russian Arashikage Dojo, with a breakaway faction embracing technology and enhancing their bodies with cybernetics. This faction became the Blue Ninja cyborgs. While he is explaining this, a van carrying two Blue Ninja cyborgs drives in front of the dojo. A Blue Ninja fires an RPG at the dojo (Issue #171).
          </p>
          <p>
            The Blue Ninja enter the wreckage of the dojo, where they are confronted by Snake Eyes, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, <Link to="/character-bios/Billy">Billy</Link>, and the Russian Master. <Link to="/character-bios/Billy">Billy</Link> is killed. Snake Eyes takes vengeance, killing the two Blue Ninja cyborgs (Issue #172).
          </p>
          <p>
            Snake Eyes and <Link to="/character-bios/StormShadow">Storm Shadow</Link> infiltrate <Link to="/character-bios/CobraCommander">Cobra Commander</Link>'s bed chamber at Broca Beach at night. They wake up a sleeping <Link to="/character-bios/CobraCommander">Cobra Commander</Link> and deliver <Link to="/character-bios/Billy">Billy</Link>'s body (Issue #173).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Snake Eyes' Sacrifice</h2>
          <img src={snakeEyes19} alt="Snake Eyes' sacrifice at the Pit" className="profile-block-img" />
          <p>
            In the secret sublevels below the Pit, Joseph and Jane Colton create a clone of Serpentor. Serpentor breaks free and battles the G.I. Joes, who prove no match for him. <Link to="/character-bios/Duke">Duke</Link> throws a grenade at Serpentor, but Serpentor catches it and hurls it back at <Link to="/character-bios/Duke">Duke</Link>. Snake Eyes catches the grenade and rushes toward Serpentor, using his body to push Serpentor and the grenade over the ledge. The two fall off the ledge as the grenade explodes, killing them both. Snake Eyes' sacrifice saves the G.I. Joe team (Issue #213).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Snake Eyes' Rebirth</h2>
          <img src={snakeEyes20} alt="Snake Eyes' rebirth" className="profile-block-img" />
          <p>
            As Cobra Island comes under attack and faces an existential threat, Dr. Mindbender initiates one of his backup plans. He and a Techno-Viper travel to the morgue where a cloned body of Snake Eyes is kept. Years earlier, using Snake Eyes' memories and DNA obtained by <Link to="/character-bios/Venom">Dr. Venom</Link> from the Brainwave Scanner, Dr. Mindbender had created a duplicate of Snake Eyes free of the injuries the original sustained, including those to his vocal cords. Dr. Mindbender's goal is to create a clone of Snake Eyes fully loyal to Cobra.
          </p>
          <p>
            Dr. Mindbender and the Techno-Viper bring Snake Eyes' body to the lab, where they place it in a chamber to transfer the memories and activate it. Dr. Mindbender notices that the memory of the Staten Island ferry ride with <Link to="/character-bios/Scarlett">Scarlett</Link> registers as unusually intense; the Techno-Viper reports that this memory spikes every metric. When the process ends, the clone of Snake Eyes breaks free (Issue #299).
          </p>
          <p>
            At first, Snake Eyes appears loyal to Cobra. However, the memories of <Link to="/character-bios/Scarlett">Scarlett</Link> overpower the Cobra programming. Snake Eyes turns on the Vipers in the lab, cutting a path of death and destruction. The G.I. Joe team intercepts a transmission that the real Snake Eyes is back and rushes toward the lab.
          </p>
          <p>
            In the lab's back loading bay, they find Snake Eyes battling a force of Vipers and join the fight. After the battle, Snake Eyes approaches <Link to="/character-bios/Scarlett">Scarlett</Link> on the W.H.A.L.E. and removes his mask. <Link to="/character-bios/Scarlett">Scarlett</Link> sees that his wounds to his face and vocal cords have been reversed. Snake Eyes says "Scarlett," with undamaged voice cords. The two embrace, and the original Snake Eyes rejoins the G.I. Joe team, resuming his relationship with <Link to="/character-bios/Scarlett">Scarlett</Link> (Issue #300).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Wade Collin's Funeral: Farewell to a Brother-in-Arms</h2>
          <img src={snakeEyes21} alt="Snake Eyes aboard the W.H.A.L.E. and at Wade Collins' funeral" className="profile-block-img" />
          <p>
            Snake Eyes boards the W.H.A.L.E., and the hovercraft speeds away from Cobra Island as the countdown ticks toward detonation of the Mutant Zombie Virus Bomb. Aboard the W.H.A.L.E. are a wounded <Link to="/character-bios/Wade">Wade Collins</Link>, <Link to="/character-bios/Laura">Laura 343</Link>, and a captured <Link to="/character-bios/CobraCommander">Cobra Commander</Link> (Issue #300). <Link to="/character-bios/Laura">Laura</Link> and <Link to="/character-bios/Wade">Wade</Link> take <Link to="/character-bios/CobraCommander">Cobra Commander</Link> below deck, and <Link to="/character-bios/Laura">Laura</Link> covers him with her pistol. <Link to="/character-bios/CobraCommander">Cobra Commander</Link> strikes her, knocks her down, and takes her pistol. <Link to="/character-bios/Wade">Wade</Link> checks on <Link to="/character-bios/Laura">Laura</Link>, then rushes toward <Link to="/character-bios/CobraCommander">Cobra Commander</Link> and is shot. <Link to="/character-bios/CobraCommander">Cobra Commander</Link> then flees on a jet sled. When <Link to="/character-bios/Stalker">Stalker</Link> and <Link to="/character-bios/SeanCollins">Sean</Link> reach the lower deck, they find <Link to="/character-bios/Laura">Laura</Link> cradling the lifeless body of <Link to="/character-bios/Wade">Wade</Link> (Issue #301).
          </p>
          <p>
            <Link to="/character-bios/Wade">Wade Collins</Link> is given a funeral with full military honors at Arlington National Cemetery, and Snake Eyes is one of the pallbearers. <Link to="/character-bios/Wade">Wade</Link> was one of the Vietnam comrades of Snake Eyes, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and <Link to="/character-bios/Stalker">Stalker</Link>, and his death leaves the three of them as the unit's only survivors (Issue #302).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">A Night Attack at the Cabin</h2>
          <img src={snakeEyes22} alt="Snake Eyes and Scarlett fight the Blue Ninja at their cabin" className="profile-block-img" />
          <p>
            Following <Link to="/character-bios/Wade">Wade Collins</Link>' funeral, Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> return to their cabin in the High Sierras to rekindle their relationship. While they are cooking dinner, the couple receives a visitor: a mother wolf and her pup. The mother wolf drops the pup off. <Link to="/character-bios/Scarlett">Scarlett</Link> says, "It's one of Timber's progeny, bearing a gift or maintaining a pact created years ago... Take him, Snake Eyes." Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> adopt the pup, who becomes the newest <Link to="/character-bios/Timber">Timber</Link> (Issue #302).
          </p>
          <p>
            In the middle of the night, <Link to="/character-bios/Timber">Timber</Link> barks, alerting Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> to a threat outside. Both of them are already aware of it. Six Blue Ninja cyborgs enter the cabin and cut apart the bed, finding it empty. Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> are hiding in the rafters. They catch the Blue Ninja off guard and attack, cutting them down. One of the cyborgs activates kamikaze mode and explodes (Issue #303).
          </p>
          <p>
            Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> use the tomato sauce from an MRE as blood, faking their deaths on the cyborgs' video feed (on the other side, Serpentor Khan and Dr. Mindbender believe they are dead). They call the Pit, and the Tomahawk, piloted by <Link to="/character-bios/WildBill">Wild Bill</Link> and Lift Ticket, soon arrives. The tech team aboard to collect the Blue Ninja parts is Mainframe, Airtight, and Black Hat (Issue #304).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Dr. Venom's Easter Egg</h2>
          <img src={snakeEyes27} alt="Dr. Venom's Easter Egg is activated in Snake Eyes' mind" className="profile-block-img" />
          <p>
            When Snake Eyes was first captured by Cobra and subjected to the Brainwave Scanner in <Link to="/character-bios/Venom">Dr. Venom</Link>'s laboratory beneath the Video World in Springfield, <Link to="/character-bios/Venom">Dr. Venom</Link> planted an Easter Egg inside Snake Eyes' mind, which remains dormant until activated. The Easter Egg is designed to make Snake Eyes an agent of Cobra.
          </p>
          <p>
            Years later, <Link to="/character-bios/Dawn">Dawn Mareno</Link>, who possesses Snake Eyes' memories, is on a mission in Sierra Gordon when she suffers a concussion from the explosion of a Terror Dome. The concussion unlocks the memory of <Link to="/character-bios/Venom">Dr. Venom</Link> planting the Easter Egg (Issue #328).
          </p>
          <p>
            On Cobra Island, now under the control of Alpha-001, Dr. Mindbender discovers images appearing on the Brainwave Scanner, triggered by the memories surfacing in <Link to="/character-bios/Dawn">Dawn</Link>. The images depict the attic of Snake Eyes' mind, the symbolic representation of his memories. Dr. Mindbender realizes what the images are. Dr. Mindbender and Alpha-001 access Snake Eyes' memories inside the Brainwave Scanner and find the Easter Egg. They activate it, triggering the Easter Egg inside the minds of Snake Eyes, <Link to="/character-bios/Dawn">Dawn Mareno</Link>, and <Link to="/character-bios/SeanCollins">Sean Collins</Link>, who all share the same memories, via the Brainwave Scanner (Issue #329).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Breaking Free of the Easter Egg</h2>
          <img src={snakeEyes28} alt="Snake Eyes breaks free from the Easter Egg" className="profile-block-img" />
          <p>
            When the Easter Egg is activated, Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and <Link to="/character-bios/Timber">Timber</Link> are at their cabin in the High Sierras. A powerful storm has interrupted communications with the Pit. While eating dinner with <Link to="/character-bios/Scarlett">Scarlett</Link>, the Easter Egg activates. Snake Eyes screams, puts his hand over his face, and yells at <Link to="/character-bios/Scarlett">Scarlett</Link> to run (Issue #329).
          </p>
          <p>
            Snake Eyes puts his mask on and draws his sword, to the shock of <Link to="/character-bios/Scarlett">Scarlett</Link>. Snake Eyes attacks <Link to="/character-bios/Scarlett">Scarlett</Link>, which causes her to flee the cabin. Snake Eyes chases after her, with <Link to="/character-bios/Timber">Timber</Link> in pursuit of Snake Eyes. <Link to="/character-bios/Scarlett">Scarlett</Link> flees, slips, and falls down a slope, landing in front of a grizzly bear.
          </p>
          <p>
            While pursuing <Link to="/character-bios/Scarlett">Scarlett</Link>, Snake Eyes accesses the attic of his mind and finds the Easter Egg. He destroys the Easter Egg, freeing himself from its control. While this is happening, <Link to="/character-bios/Timber">Timber</Link> runs past Snake Eyes and attacks the bear. The bear tosses <Link to="/character-bios/Timber">Timber</Link> away and wounds <Link to="/character-bios/Scarlett">Scarlett</Link>. Snake Eyes jumps at the bear and drives his blade through the bear's skull, killing it. In the rain, Snake Eyes embraces the wounded <Link to="/character-bios/Scarlett">Scarlett</Link>, with <Link to="/character-bios/Timber">Timber</Link> watching nearby (Issue #330).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Freeing Dawn from the Easter Egg</h2>
          <img src={snakeEyes29} alt="Snake Eyes frees Dawn from the Easter Egg" className="profile-block-img" />
          <p>
            When <Link to="/character-bios/Dawn">Dawn Mareno</Link> returns to the Pit from her mission in Sierra Gordon, she reports the flashbacks of <Link to="/character-bios/Venom">Dr. Venom</Link>'s Easter Egg to <Link to="/character-bios/Duke">Duke</Link> and <Link to="/character-bios/Stalker">Stalker</Link>. <Link to="/character-bios/Dawn">Dawn</Link> agrees to be locked up voluntarily in the Pit. While being escorted to the holding cell by Law & Order, <Link to="/character-bios/Roadblock">Roadblock</Link>, and <Link to="/character-bios/Jinx">Jinx</Link>, the Easter Egg is activated (Issue #329). <Link to="/character-bios/Dawn">Dawn</Link> overpowers the Joes, knocking Law & Order, <Link to="/character-bios/Roadblock">Roadblock</Link>, and <Link to="/character-bios/Jinx">Jinx</Link> unconscious.
          </p>
          <p>
            Through the camera system, Mainframe locates <Link to="/character-bios/Dawn">Dawn</Link> in the training area. <Link to="/character-bios/Duke">Duke</Link> orders Mainframe to contain <Link to="/character-bios/Dawn">Dawn</Link> there (Issue #330).
          </p>
          <p>
            The Tomahawk arrives in the High Sierras to retrieve Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> in the heavy rain. The Joes believe Snake Eyes is under the control of <Link to="/character-bios/Venom">Dr. Venom</Link>'s Easter Egg. On board the Tomahawk are Shockwave and <Link to="/character-bios/RockRoll">Rock 'n Roll</Link>. Shockwave is armed with a tranquilizer dart gun to immobilize Snake Eyes. As soon as Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> step off the Tomahawk, Snake Eyes disarms Shockwave. <Link to="/character-bios/Scarlett">Scarlett</Link> explains that Snake Eyes went into his own memories and destroyed the Easter Egg.
          </p>
          <p>
            Snake Eyes and <Link to="/character-bios/Scarlett">Scarlett</Link> return to the Pit. Snake Eyes enters the training area unarmed, showing <Link to="/character-bios/Dawn">Dawn</Link> he means her no harm. <Link to="/character-bios/Dawn">Dawn</Link> appears and attacks Snake Eyes. Snake Eyes disarms her. Snake Eyes uses the Arashikage mindset to capture <Link to="/character-bios/Dawn">Dawn</Link>'s attention. Snake Eyes then uses the kuro-kage mind meld to enter <Link to="/character-bios/Dawn">Dawn</Link>'s mind. Inside her mind, represented by the attic, Snake Eyes finds the Easter Egg and destroys it, setting <Link to="/character-bios/Dawn">Dawn</Link> free (Issue #331).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Freeing Sean Collins from the Easter Egg</h2>
          <img src={snakeEyes30} alt="Snake Eyes frees Sean Collins from the Easter Egg" className="profile-block-img" />
          <p>
            The Easter Egg activates inside <Link to="/character-bios/SeanCollins">Sean Collins</Link> while he is on a mission in Darklonia with Agent Helix and Beachhead (Issue #330). <Link to="/character-bios/SeanCollins">Sean</Link> goes rogue, destroys a Terror Dome, and leaves his team, driving away in a stolen Cobra Stinger. Helix and Beachhead provide a sitrep to <Link to="/character-bios/Duke">Duke</Link> inside the Pit. <Link to="/character-bios/Duke">Duke</Link>, Snake Eyes, <Link to="/character-bios/Scarlett">Scarlett</Link>, and <Link to="/character-bios/Roadblock">Roadblock</Link> depart in the C-130 to Darklonia to find <Link to="/character-bios/SeanCollins">Sean</Link>.
          </p>
          <p>
            Over Darklonia, the C-130 pilots, <Link to="/character-bios/WildBill">Wild Bill</Link> and Lift Ticket, spot the Stinger that <Link to="/character-bios/SeanCollins">Sean</Link> stole. The C-130 slows down and descends above the Stinger. Snake Eyes jumps out of the C-130, in front of the path of the Stinger. Snake Eyes throws caltrops, popping the Stinger's tires and causing it to crash.
          </p>
          <p>
            <Link to="/character-bios/SeanCollins">Sean</Link> jumps out of the Stinger and attacks Snake Eyes. Snake Eyes disarms <Link to="/character-bios/SeanCollins">Sean</Link> and pushes him away. As <Link to="/character-bios/SeanCollins">Sean</Link> runs toward Snake Eyes, Snake Eyes invokes the Arashikage mindset, allowing the two to be inserted into Snake Eyes' memories (the attic). Inside the attic, Snake Eyes finds the Easter Egg and destroys it, setting <Link to="/character-bios/SeanCollins">Sean</Link> free (Issue #332).
          </p>
        </section>

        <section className="profile-notes">
          <h2 className="profile-notes-title">Notes from the Field</h2>
          <p>
            Larry Hama based the physical appearance of the unmasked Snake Eyes on Sgt. Bob Light, a Huey door gunner of the 1st Air Cavalry whom he knew during the Vietnam War. Sgt. Light had slicked-back blond hair and a tall, lean physique. He served on Bart Wulf's Huey. Wulf is another one of Mr. Hama's friends he met in Vietnam, who became the basis for <Link to="/character-bios/WildBill">Wild Bill</Link>.
          </p>
          <p>
            During the Marvel run (1982–1994), six versions of Snake Eyes action figures were produced: the <a href="https://www.yojoe.com/action/82/snakeeyes.shtml" target="_blank" rel="noopener noreferrer">1982 version 1</a> (with a <a href="https://www.yojoe.com/action/83/snakeeyes1p5.shtml" target="_blank" rel="noopener noreferrer">1983 swivel-arm version 1.5</a>), the <a href="https://www.yojoe.com/action/85/snakeeyes2.shtml" target="_blank" rel="noopener noreferrer">1985 version 2</a>, the <a href="https://www.yojoe.com/action/89/snakeeyes3.shtml" target="_blank" rel="noopener noreferrer">1989 version 3</a>, the <a href="https://www.yojoe.com/action/91/snakeeyes4.shtml" target="_blank" rel="noopener noreferrer">1991 version 4</a>, the <a href="https://www.yojoe.com/action/93/snakeeyes5.shtml" target="_blank" rel="noopener noreferrer">1993 version 5</a>, and the <a href="https://www.yojoe.com/action/94/snakeeyes6.shtml" target="_blank" rel="noopener noreferrer">1994 Shadow Ninja variant</a> (identical to version 5, but with color-changing plastic). Numerous further versions of Snake Eyes were produced following the Marvel run. Snake Eyes obtains his version 3 uniform by assembling an amalgamation of the Paine Brothers' uniforms from the sub-basement of the Cobra Consulate (<Link to="/comic-issues/Issue95">Issue #95</Link>). Following the reactivation of the G.I. Joe team, Snake Eyes wears either his version 1 or version 2 uniform.
          </p>
          <p>
            The first two versions of Snake Eyes' file card list his rank as E-5. When Snake Eyes first meets <Link to="/character-bios/Hawk">Hawk</Link> at the airport, he is shown wearing sergeant's stripes (E-5) on his uniform (<Link to="/comic-issues/Issue26">Issue #26</Link>). Snake Eyes' file cards for the remainder of the Marvel run list his rank as E-7 (Sergeant First Class).
          </p>
        </section>

        <div className="profile-back-row">
          <Link to="/character-bios" className="btn">Back to Character Bios</Link>
        </div>

      </div>
    </main>
  );
};

export default SnakeEyes;
