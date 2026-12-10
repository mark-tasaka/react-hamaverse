import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Common.css';
import './css/CharacterProfile.css';

import scarlett1 from './img/scarlett/scarlett-1.png';
import scarlett2 from './img/scarlett/scarlett-2.png';
import scarlett3 from './img/scarlett/scarlett-3.png';
import scarlett4 from './img/scarlett/scarlett-4.png';
import scarlett5 from './img/scarlett/scarlett-5.png';
import scarlett6 from './img/scarlett/scarlett-6.png';
import scarlett7 from './img/scarlett/scarlett-7.png';
import scarlett8 from './img/scarlett/scarlett-8.png';
import scarlett9 from './img/scarlett/scarlett-9.png';
import scarlett10 from './img/scarlett/scarlett-10.png';
import scarlett11 from './img/scarlett/scarlett-11.png';
import scarlett12 from './img/scarlett/scarlett-12.png';
import scarlett13 from './img/scarlett/scarlett-13.png';
import scarlett14 from './img/scarlett/scarlett-14.png';
import scarlett15 from './img/scarlett/scarlett-15.png';
import scarlett16 from './img/scarlett/scarlett-16.png';
import scarlett17 from './img/scarlett/scarlett-17.png';
import scarlett18 from './img/scarlett/scarlett-18.png';
import scarlett19 from './img/scarlett/scarlett-19.png';
import scarlett20 from './img/scarlett/scarlett-20.png';
import scarlett21 from './img/scarlett/scarlett-21.png';

const Scarlett: React.FC = () => {
  return (
    <main className="character-profile-page">
      <div className="container">
        <h1 className="character-profile-title">Scarlett (Shana O'Hara)</h1>

        <p className="profile-intro">
          Shana M. O'Hara (Scarlett) was born in Atlanta, Georgia. She has at least four siblings — three unnamed brothers and a sister named <Link to="/character-bios/Sioban">Sioban</Link>. Scarlett's father and three brothers are martial arts instructors, while her sister is an attorney. Scarlett started her martial arts training at nine and earned her first black belt at fifteen. She is one of the original members of G.I. Joe and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' lover.
        </p>

        <section className="profile-block">
          <h2 className="profile-block-title">First Meeting Snake Eyes</h2>
          <img src={scarlett1} alt="Scarlett training the Joes in hand-to-hand combat" className="profile-block-img" />
          <p>
            When the G.I. Joe team was forming, Scarlett ran a hand-to-hand combat session to teach the Joes how to fight. She first spars with <Link to="/character-bios/Steeler">Steeler</Link>, easily throwing him to the ground, but knows she still needs to prove to the guys that this was no fluke. Her next opponent is <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, who allows Scarlett to throw him to spare her pride in front of the others. Scarlett recognizes he is a highly skilled martial artist, who allowed her to win. Scarlett is intrigued with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and wants to know more about him.
          </p>
          <p>
            After practice, Scarlett catches up to <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> off base, and the two talk. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> admits he studied martial arts in Japan, and the two catch a ferry to Manhattan for dinner. On the ferry, Scarlett learns about his twin sister and the tragic accident that claimed the lives of his family (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Helicopter Accident</h2>
          <img src={scarlett2} alt="Scarlett and the Joes in a helicopter accident" className="profile-block-img" />
          <p>
            Months later, Scarlett, <Link to="/character-bios/RockRoll">Rock 'n Roll</Link>, and <Link to="/character-bios/Grunt">Grunt</Link> are on a mission in the Middle East, traveling in one of two helicopters. Neither aircraft has proper dust filters, and the helicopter carrying the four of them stalls and spins out of control after sand is sucked into the engine. The pilot orders the crew to jump. <Link to="/character-bios/RockRoll">Rock 'n Roll</Link> and <Link to="/character-bios/Grunt">Grunt</Link> jump clear, but the door next to Scarlett slams shut, trapping her web gear. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> stays aboard, trying to save her. The helicopter crashes into the second one, knocking Scarlett unconscious.
          </p>
          <p>
            When Scarlett wakes up, she learns that <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, badly injured, has carried her out of the burning wreckage. Aviation fuel from the second helicopter had sprayed through the plexiglass during the crash, burning his face and severing his vocal cords (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Snake Eyes' Return from the Hospital</h2>
          <img src={scarlett3} alt="Snake Eyes returning from the hospital" className="profile-block-img" />
          <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> returns to the G.I. Joe team after six months in the hospital. He could have retired on disability but chooses to stay. Scarlett wants to resume her relationship with him, but he gently pushes her away (<Link to="/comic-issues/Issue27">Issue #27</Link>).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Escape from Springfield</h2>
          <img src={scarlett21} alt="Scarlett, Zap, and Billy escape from Springfield" className="profile-block-img" />
          <p>
            Scarlett, <Link to="/character-bios/Zap">Zap</Link>, and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> are captured, gassed unconscious, and taken to the Cobra-occupied town of Springfield. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is subjected to <Link to="/character-bios/Venom">Dr. Venom</Link>'s Brainwave Scanner, while Scarlett and <Link to="/character-bios/Zap">Zap</Link> are locked in a cell shared with <Link to="/character-bios/Billy">Billy</Link>, a captured anti-Cobra youth. When Scarlett and <Link to="/character-bios/Zap">Zap</Link> wake up, they are still hallucinating from the drugs used on them.
          </p>
          <p>
            Later that day, Cobra guards slip cups of water and bread on a tray into the cell. Once the guards are gone, <Link to="/character-bios/Billy">Billy</Link> tells Scarlett and <Link to="/character-bios/Zap">Zap</Link> that the water is drugged, and demonstrates how to neutralize the drugs by placing the water near the light bulb. With the drugs neutralized, Scarlett and <Link to="/character-bios/Zap">Zap</Link> drink the water and pretend to have passed out. <Link to="/character-bios/Billy">Billy</Link> then starts screaming about the anti-Cobra underground meeting happening that night. The guards hear this over the monitor and decide to take <Link to="/character-bios/Billy">Billy</Link> to <Link to="/character-bios/Venom">Dr. Venom</Link> to learn more. Two guards enter the cell, and Scarlett and <Link to="/character-bios/Zap">Zap</Link> knock them out and take their uniforms.
          </p>
          <p>
            Dressed in Cobra uniforms, Scarlett and <Link to="/character-bios/Zap">Zap</Link> escort <Link to="/character-bios/Billy">Billy</Link> past the guard in the control room. He tells them to bring <Link to="/character-bios/Billy">Billy</Link> to <Link to="/character-bios/Venom">Dr. Venom</Link> for interrogation, reminding them to change into civilian clothes before reaching the surface. Scarlett and <Link to="/character-bios/Zap">Zap</Link> acquire civilian clothing and steal a car. Inside, <Link to="/character-bios/Billy">Billy</Link> tells them how the town became indoctrinated into Cobra: it started as a pyramid scheme selling household products door-to-door and morphed into indoctrination meetings.
          </p>
          <p>
            <Link to="/character-bios/Billy">Billy</Link> directs Scarlett and <Link to="/character-bios/Zap">Zap</Link> to Video World, where <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is being held in <Link to="/character-bios/Venom">Dr. Venom</Link>'s basement lab. They enter the arcade, which is filled with youths. <Link to="/character-bios/Billy">Billy</Link> points out that several of them are junior Cobra officers. The youths recognize <Link to="/character-bios/Billy">Billy</Link>, and they attack the trio (one of the video machines turns out to be a functional laser). <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> breaks free from <Link to="/character-bios/Venom">Dr. Venom</Link>'s lab and bursts through the door into the arcade. The three Joes and <Link to="/character-bios/Billy">Billy</Link> flee, escaping in the stolen car outside.
          </p>
          <p>
            <Link to="/character-bios/Billy">Billy</Link> gives the Joes directions to the Springfield Municipal Airport, their way home. They arrive at the airport and find the aircraft that had transported them to Springfield. They sneak up on the ground crew and tie them up. As the Joes are about to board, <Link to="/character-bios/Zap">Zap</Link> tells <Link to="/character-bios/Billy">Billy</Link> to come with them. <Link to="/character-bios/Billy">Billy</Link> says he has to stay: his family is here, hiding underground and working against Cobra. The Joes depart, and <Link to="/character-bios/Billy">Billy</Link> remains in Springfield (Issue #10).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">First Encounter with Storm Shadow</h2>
          <img src={scarlett4} alt="Scarlett's first encounter with Storm Shadow" className="profile-block-img" />
          <p>
            While making her yearly qualifying jump, Scarlett is captured by <Link to="/character-bios/StormShadow">Storm Shadow</Link>, who is operating a Cobra C.L.A.W. (Covert Light Aerial Weapon) (Issue #22). <Link to="/character-bios/StormShadow">Storm Shadow</Link> flies her to Cobra's Silent Castle, where she is presented to <Link to="/character-bios/CobraCommander">Cobra Commander</Link>. He then takes Scarlett to a dungeon, chaining her wrists to an anchor set into the ground. The only access to the dungeon is a manhole above.
          </p>
          <p>
            While this is happening, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> makes a HALO jump from a C-130, landing atop the castle. Using her hairpin, Scarlett unlocks the chains. When <Link to="/character-bios/StormShadow">Storm Shadow</Link> opens the manhole cover, Scarlett lassos the chain around him and pulls him down into the dungeon, then escapes through the opening herself.
          </p>
          <p>
            Scarlett comes across two Cobra troopers carrying a C.L.A.W. (likely the one <Link to="/character-bios/StormShadow">Storm Shadow</Link> had used) and knocks them unconscious using the chain as a weapon. She straps on the C.L.A.W. and flies off. From one of the castle's balconies, she spots <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. <Link to="/character-bios/StormShadow">Storm Shadow</Link> then reappears, and the two engage in combat. During the fight, the wrapping on one of <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s forearms unravels, revealing the same tattoo <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> bears on his own forearm.
          </p>
          <p>
            Scarlett lands the C.L.A.W. in front of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. <Link to="/character-bios/StormShadow">Storm Shadow</Link> hurls his sword toward her, but <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, appearing from behind, catches the blade in midair. The two then fly off together, escaping the Silent Castle (<Link to="/comic-issues/Issue21">Issue #21</Link>).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Fight on a Moving Train</h2>
          <img src={scarlett13} alt="Scarlett and Wild Bill in the Dragonfly searching for Snake Eyes and Storm Shadow" className="profile-block-img" />
          <p>
            At the Pit, Scarlett intercepts a police call reporting a fight between <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link>. <Link to="/character-bios/Hawk">Hawk</Link> dispatches the Dragonfly and the VAMP to find the two. The Dragonfly's role is aerial reconnaissance, with <Link to="/character-bios/WildBill">Wild Bill</Link> and Scarlett aboard, while <Link to="/character-bios/Hawk">Hawk</Link>, <Link to="/character-bios/Clutch">Clutch</Link>, and <Link to="/character-bios/Stalker">Stalker</Link> crew the VAMP.
          </p>
          <p>
            From the Dragonfly, Scarlett spots <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link> battling on top of a moving train, and the Dragonfly circles overhead. <Link to="/character-bios/StormShadow">Storm Shadow</Link> has his back to the front of the train and does not see the tunnel ahead. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> drops his weapon and jumps back between the moving train cars, causing <Link to="/character-bios/StormShadow">Storm Shadow</Link> to do the same. This saves <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s life.
          </p>
          <p>
            The Dragonfly lands, and Scarlett and <Link to="/character-bios/WildBill">Wild Bill</Link> run toward the now-stopped train. She finds <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> sitting between the cars and asks where <Link to="/character-bios/StormShadow">Storm Shadow</Link> is. She pauses, looks at her silent companion, and says, "Why do I bother asking... you never answer." (Issues <Link to="/comic-issues/Issue27">#27</Link> and #250).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Ambush on the Staten Island Ferry</h2>
          <img src={scarlett12} alt="Scarlett and Snake Eyes under attack aboard the Staten Island ferry" className="profile-block-img" />
          <p>
            Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> ride the Staten Island ferry in civilian attire, with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> disguised by a rubber mask. A group of four undercover Siegies (Crimson Guards), en route to a training mission, recognize Scarlett. They do not recognize <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> beneath the mask. Their leader, Fred II (<Link to="/character-bios/Wade">Wade Collins</Link>), radios the discovery to his superiors. When <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> steps away to buy food, three of the Siegies surround Scarlett, discreetly draw their guns, and order her to walk slowly back to their car.
          </p>
          <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> returns and throws hot coffee in one Siegie's face. <Link to="/character-bios/Wade">Fred II</Link> gets out of the car and fires his silenced pistol at <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, who dodges the shot. The rounds instead hit the coffee-burned Siegie, killing him. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> grabs the fallen Siegie's gun and opens fire on <Link to="/character-bios/Wade">Fred II</Link>, hitting the car but missing him.
          </p>
          <p>
            The other two Siegies drag Scarlett through a door deeper into the ferry. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> attacks the first, giving Scarlett the chance to turn on the one holding her, and both Siegies are thrown down the stairs. <Link to="/character-bios/Wade">Fred II</Link> follows through the doorway, closes it behind him, and cuts the lights, using his weapon's image intensifier to track Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> in the dark.
          </p>
          <p>
            <Link to="/character-bios/Wade">Fred II</Link> and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> exchange fire, with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> using the guns of the unconscious Siegies, until both run out of ammunition. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> lunges at <Link to="/character-bios/Wade">Fred II</Link>, driving him through a hatch on the side of the ship, then catches his jacket to keep him from falling overboard. In the struggle, <Link to="/character-bios/Wade">Fred II</Link> notices something off about <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' face and tears away the mask, screaming in horror at what lies beneath. He loses his grip and falls backward into the water (Issues #36 and #255).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Comforting Snake Eyes at the PX</h2>
          <img src={scarlett15} alt="Scarlett comforts Snake Eyes at the PX Snack Bar" className="profile-block-img" />
          <p>
            In Springfield, the Soft Master discovers from the computers at the Springfield Police Station who killed the Hard Master (Issue #42). He transmits the message in Morse code to <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> at Fort Wadsworth. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> delivers the message to <Link to="/character-bios/StormShadow">Storm Shadow</Link> at his secret New York water tower base. <Link to="/character-bios/StormShadow">Storm Shadow</Link> learns the killer is <Link to="/character-bios/Zartan">Zartan</Link>. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/StormShadow">Storm Shadow</Link> join forces, steal one of the <Link to="/character-bios/Baroness">Baroness</Link>' Rattlers, and travel to Cobra Island to exact revenge on <Link to="/character-bios/Zartan">Zartan</Link> (Issue #45).
          </p>
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link> and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> are unsuccessful, and <Link to="/character-bios/Zartan">Zartan</Link> flees from Cobra Island. While escaping, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> witnesses the <Link to="/character-bios/Baroness">Baroness</Link> shooting <Link to="/character-bios/StormShadow">Storm Shadow</Link> on the beach. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> believes <Link to="/character-bios/StormShadow">Storm Shadow</Link> is dead (Issue #47).
          </p>
          <p>
            A few days later, Scarlett is with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> at the PX Snack Bar at Fort Wadsworth. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is deep in thought over the loss of his sword brother. Scarlett comforts him. She does not hold a grudge against <Link to="/character-bios/StormShadow">Storm Shadow</Link> for kidnapping her, as she has forgiven him for his actions and knows what he means to <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>.
          </p>
          <p>
            Scarlett tells <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> that his sword brother made vengeance the sole purpose of his existence. She tells him he cannot base his own life on that and needs to leave room for love in it. With those words, she takes <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' hand and leads him away from the table, saying they are going to the dispensary together to cheer up <Link to="/character-bios/RipCord">Rip Cord</Link> (Issue #48).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Borovia</h2>
          <img src={scarlett5} alt="Scarlett's mission to Borovia" className="profile-block-img" />
          <p>
            <Link to="/character-bios/Stalker">Stalker</Link>, Snow Job, <Link to="/character-bios/QuickKick">Quick Kick</Link>, and Outback are sent on a covert mission to Borovia (a Communist state) under the guise of trade emissaries. Their cover is blown, and <Link to="/character-bios/Stalker">Stalker</Link>, Snow Job, and <Link to="/character-bios/QuickKick">Quick Kick</Link> are captured, while Outback escapes. For political reasons, the U.S. State Department denies any connection with the captured Joes, and as a result, the Joes are not authorized to launch a rescue mission (Issue #61).
          </p>
          <p>
            Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, <Link to="/character-bios/Flint">Flint</Link>, and <Link to="/character-bios/LadyJay">Lady Jaye</Link> are on vacation in Grenada. While walking down a dirt road, the four run into <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' old friend, the <Link to="/character-bios/BlindMaster">Blind Master</Link>, disguised as a blind man on his way to visit his daughter. The blind man asks for help guiding him to the airport, so he won't be late. He insists on taking a shortcut through a field of tall grass. Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> take the blind man through the field; <Link to="/character-bios/Flint">Flint</Link> and <Link to="/character-bios/LadyJay">Lady Jaye</Link> continue down the road.
          </p>
          <p>
            The field turns out to be a minefield. A powerful explosion goes off, making it appear that Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and the blind man have been killed. The blast is so large that <Link to="/character-bios/Flint">Flint</Link>, at first, believes they were vaporized by it. In reality, the <Link to="/character-bios/BlindMaster">Blind Master</Link> has orchestrated the whole thing so that Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> can fake their deaths and slip away on an unauthorized mission to rescue the three captured Joes in Borovia (Issue #63).
          </p>
          <p>
            Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and the <Link to="/character-bios/BlindMaster">Blind Master</Link> first travel to France (Issue #64). From there, they make their way to Borovia, where they find work in the <Link to="/character-bios/WhiteClown">White Clown</Link>'s circus troupe (Issue #65). The <Link to="/character-bios/WhiteClown">White Clown</Link> is assisted by <Link to="/character-bios/Orlovsky">Orlovsky</Link> the dwarf. The trio learns that the <Link to="/character-bios/WhiteClown">White Clown</Link>'s lover, <Link to="/character-bios/Magda">Madga</Link>, is imprisoned in a gulag for criticizing the government — a different gulag from the one holding the three captured Joes.
          </p>
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link>, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/Billy">Billy</Link> arrive at the circus, and the six mount a rescue mission together. They kill the guards and free the prisoners, including the three Joes. As they head for the border, the <Link to="/character-bios/WhiteClown">White Clown</Link> and <Link to="/character-bios/Orlovsky">Orlovsky</Link> appear in a car hauling their circus cannon. The Joes are loaded into the cannon and fired into the river bordering Borovia, allowing them to safely bypass the barbed wire fence, and guard towers along the border (Issue #66).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Keeping Watch over Storm Shadow</h2>
          <img src={scarlett16} alt="Scarlett and the Joes are ambushed by the Red Ninja" className="profile-block-img" />
          <p>
            In the aftermath of <Link to="/character-bios/Zartan">Zartan</Link>'s attack in San Francisco (Issue #85), <Link to="/character-bios/Jinx">Jinx</Link> believes he will launch further attacks on <Link to="/character-bios/StormShadow">Storm Shadow</Link>. Scarlett, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> stay in the High Sierras, keeping watch over <Link to="/character-bios/StormShadow">Storm Shadow</Link>. One night, as Scarlett sits around a campfire with the others, an arrow is fired into a nearby log. They douse the fire, and a wounded <Link to="/character-bios/Timber">Timber</Link> returns with a torn scrap of a Red Ninja's outfit in his mouth. <Link to="/character-bios/StormShadow">Storm Shadow</Link> believes <Link to="/character-bios/Zartan">Zartan</Link> is ready to meet him and tells Scarlett, <Link to="/character-bios/Jinx">Jinx</Link>, and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> to wait behind. <Link to="/character-bios/StormShadow">Storm Shadow</Link> departs for the waterfall, though it is not <Link to="/character-bios/Zartan">Zartan</Link> waiting for him there, but the Red Ninja driver he had struck with the arrow (Issue #90).
          </p>
          <p>
            Scarlett, <Link to="/character-bios/Jinx">Jinx</Link>, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and <Link to="/character-bios/Timber">Timber</Link> are surrounded by Red Ninja while <Link to="/character-bios/StormShadow">Storm Shadow</Link> confronts their leader. The Red Ninja reveal the Arashikage tattoo on their right forearms and say they have come to set things right. A battle ensues. With only three Red Ninja remaining, Scarlett and <Link to="/character-bios/Jinx">Jinx</Link> have suffered injuries that prevent them from continuing to fight. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/Timber">Timber</Link> kill the remaining three. <Link to="/character-bios/Jinx">Jinx</Link> spots <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s body drifting down the river, and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/Timber">Timber</Link> jump in and retrieve the injured <Link to="/character-bios/StormShadow">Storm Shadow</Link> (Issue #91).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Bern Institute of Reconstructive Surgery</h2>
          <img src={scarlett6} alt="The Bern Institute of Reconstructive Surgery" className="profile-block-img" />
          <p>
            Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> travel to the Bern Institute of Reconstructive Surgery in Switzerland, where <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link> has developed a new technique in facial reconstructive surgery. Outside the hospital, Scarlett tells <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> the new technique is dangerous, possibly even fatal, and that he doesn't need to go through with it for her sake — she loves him just the way he is.
          </p>
          <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> takes her hand, looks up at the sun and touches his rubber facial mask with the other hand. He then glances toward another couple walking by with their arms around each other. Scarlett understands then that <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> wants to be able to walk down the street holding her hand, feeling the sun on his own skin.
          </p>
          <p>
            Scarlett accompanies <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> as <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link> examines his face. When <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link> explains that the first procedure will take place the next morning, she hugs <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> (<Link to="/comic-issues/Issue93">Issue #93</Link>).
          </p>
          <p>
            During the sixth and final procedure, Scarlett receives a call from <Link to="/character-bios/Hawk">Hawk</Link> at the hospital. <Link to="/character-bios/Hawk">Hawk</Link> tells her that <Link to="/character-bios/Zarana">Zarana</Link>, who works for Cobra, has just awoken from a coma and has been rambling about a plot between the <Link to="/character-bios/Baroness">Baroness</Link> and <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link>. Scarlett drops the phone as a Cobra transport helicopter lands on the hospital's roof.
          </p>
          <p>
            Scarlett pulls her Uzi from her purse, enters the surgery room, and ties up <Link to="/character-bios/Hundtkinder">Dr. Hundtkinder</Link> and the nurses. She puts the unconscious <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> in a wheelchair and heads for the exit, but in the hallway, the <Link to="/character-bios/Baroness">Baroness</Link> and her Vipers catch up to her, and a gunfight breaks out.
          </p>
          <p>
            Scarlett pushes <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' wheelchair into a room while she returns fire, then moves inside herself. A round hits her in the upper arm as a group of Alley Vipers crash through the windows. The <Link to="/character-bios/Baroness">Baroness</Link> enters and kicks the Uzi out of Scarlett's hand. When one of the Vipers asks if they should finish her off, the <Link to="/character-bios/Baroness">Baroness</Link> says no — she wants to do it herself — and shoots Scarlett point-blank in the head (<Link to="/comic-issues/Issue94">Issue #94</Link>). Scarlett does not die from the shot; the bullet strikes the dome of her skull at an oblique angle, deflecting off and leaving her in a coma instead (<Link to="/comic-issues/Issue95">Issue #95</Link>).
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Waking Up from the Coma</h2>
          <img src={scarlett7} alt="Scarlett waking up from her coma" className="profile-block-img" />
          <p>
            Scarlett wakes from her coma in a New York City hospital, asking where she is and where <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is. She soon discovers that her sister, <Link to="/character-bios/Sioban">Sioban</Link>, an attorney, is at the hospital with a court order to end her life support (Issue #103).
          </p>
          <p>
            <Link to="/character-bios/Sioban">Sioban</Link> and Scarlett talk, and Scarlett realizes the push to end her life support has much to do with the family house in Atlanta. She tells <Link to="/character-bios/Sioban">Sioban</Link> that if the house means that much to her, she'll sign it over to her. In tears, <Link to="/character-bios/Sioban">Sioban</Link> leaves the room just as <Link to="/character-bios/Hawk">Hawk</Link> arrives (Issue #104).
          </p>
          <p>
            <Link to="/character-bios/Hawk">Hawk</Link> tells Scarlett that <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is in Borovia. Scarlett is shocked, pointing out that the Borovian government is in the midst of collapse, the country is in anarchy, and there are rumors of wholesale slaughter of ethnic minorities. General Thurston Crowther enters and reveals that <Link to="/character-bios/StormShadow">Storm Shadow</Link> had blackmailed him into sending <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> on the mission (Issue #105).
          </p>
          <p>
            An undisclosed amount of time passes. <Link to="/character-bios/Crowther">General Crowther</Link> visits Scarlett in her room, telling her that <Link to="/character-bios/StormShadow">Storm Shadow</Link> and <Link to="/character-bios/Stalker">Stalker</Link> have escaped capture. He believes they are hiding at <Link to="/character-bios/StormShadow">Storm Shadow</Link>'s secret hideout in New York and that Scarlett knows where it is. She refuses to answer, insisting it's up to her to find <Link to="/character-bios/StormShadow">Storm Shadow</Link> herself.
          </p>
          <p>
            <Link to="/character-bios/Hawk">Hawk</Link> enters and tells Scarlett she isn't going anywhere — he has already notified the hospital to keep her detained. He leaves the room with <Link to="/character-bios/Crowther">General Crowther</Link> just as <Link to="/character-bios/Sioban">Sioban</Link> enters. Outside, <Link to="/character-bios/Hawk">Hawk</Link> confronts the General, demanding to know why he's badgering Scarlett, why he ordered the arrest of <Link to="/character-bios/StormShadow">Storm Shadow</Link> and <Link to="/character-bios/Stalker">Stalker</Link>, where they are now, and what <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' real mission in Borovia was. While the two argue, Scarlett slips past them disguised as <Link to="/character-bios/Sioban">Sioban</Link>, having tied her sister up and taken her clothes.
          </p>
          <p>
            Scarlett gets off at a subway stop, where a would-be mugger confronts her with a knife. She disarms him, breaks his elbow, and walks off with his knife. Later, she runs into <Link to="/character-bios/StormShadow">Storm Shadow</Link> fleeing from Night Creepers. She confronts him just as the Night Creepers open fire with arrows, and <Link to="/character-bios/StormShadow">Storm Shadow</Link> pushes the two of them onto the tracks in front of an oncoming subway train to escape.
          </p>
          <p>
            <Link to="/character-bios/StormShadow">Storm Shadow</Link> pulls them both to safety between the train cars. In the chaos, Scarlett accidentally stabs him in the back. Shocked, she cries out, "What have I done?" (Issue #107).
          </p>
          <p>
            Scarlett brings the wounded <Link to="/character-bios/StormShadow">Storm Shadow</Link> to <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' secret hideout behind the isolation tank at Columbia University. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/Stalker">Stalker</Link> arrive shortly after. Scarlett watches as <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> uses the Arashikage Mindset to stabilize him, then calls for an ambulance (Issue #108).
          </p>
        </section>

 <section className="profile-block">
          <h2 className="profile-block-title">Retirement to the High Sierras</h2>
          <img src={scarlett11} alt="The reactivation of the G.I. Joe team" className="profile-block-img" />
          <p>
            A month after G.I. Joe is disbanded, Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, <Link to="/character-bios/Hawk">Hawk</Link>, and a select team of Joes go on one last mission (Frontline Issue #1). Afterward, Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> retire to their cabin in the High Sierras.
          </p>
          <p>
            A month later, <Link to="/character-bios/Stalker">Stalker</Link> — now a recruiting sergeant in Detroit — receives a heartfelt letter from Scarlett. She tells him they're in the process of expanding the cabin to make room for guests, hinting that she hopes to have children soon. She asks how he's doing now that he's stuck behind a desk, mentions that Gung-Ho is stationed at Guantánamo (Gitmo) and <Link to="/character-bios/Duke">Duke</Link> at Fort Benning, and closes with the sad news that <Link to="/character-bios/Timber">Timber</Link> has passed — but not before leaving them one last surprise: he sired a litter of pups (Frontline Issue #4).
          </p>
          <p>
            The final page shows Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> standing over <Link to="/character-bios/Timber">Timber</Link>'s freshly dug grave, as one of his pups runs to them and leaps into <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' arms. The mother wolf and her remaining offspring move off into the distance, leaving the one pup behind with Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>.
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Reactivation of G.I. Joe</h2>
          <img src={scarlett8} alt="The reactivation of the G.I. Joe team" className="profile-block-img" />
          <p>
            An undisclosed amount of time passes between G.I. Joe's disbandment and its reactivation. During this period, Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> live in their expanded cabin in the High Sierras.
          </p>
          <p>
            One evening, <Link to="/character-bios/Duke">Duke</Link>, driving toward the cabin, spots Scarlett's jeep on the side of the road. The windows are smashed, and an envelope addressed to "S. O'Hara" sits in the backseat, confirming it's her vehicle. Suddenly, a trio of Red Ninja appear, wearing night-vision gear.
          </p>
          <p>
            <Link to="/character-bios/Duke">Duke</Link> attacks. Scarlett, who had been hiding nearby and observing the Red Ninja, jumps out of cover to support him, and together they defeat the attackers. <Link to="/character-bios/Duke">Duke</Link> tells Scarlett, "Anabasis is a go," signaling that the G.I. Joe team has been reactivated.
          </p>
          <p>
            <Link to="/character-bios/Duke">Duke</Link> and Scarlett drive on to the cabin, where they find it burning and the bodies of Red Ninja scattered outside. They arrive in time to see <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> finishing off the last of them. Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> rejoin the reactivated G.I. Joe team (Issue #156).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Assault on the Silent Castle</h2>
          <img src={scarlett17} alt="Scarlett and Snake Eyes infiltrate the Silent Castle" className="profile-block-img" />
          <p>
            With the code phrase "Anabasis is a go," Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' first mission with the reactivated G.I. Joe team is to infiltrate the Silent Castle. The mission is led by <Link to="/character-bios/Duke">Duke</Link>, and the other members of the team are Rock 'n Roll, <Link to="/character-bios/Roadblock">Roadblock</Link>, Mainframe, and <Link to="/character-bios/Stalker">Stalker</Link>.
          </p>
          <p>
            Outfitted with scuba gear, Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> infiltrate the castle through the storm drain system while the others launch a main assault. Shortly after entering the castle, the pair are confronted by <Link to="/character-bios/StormShadow">Storm Shadow</Link>, who has been brainwashed by the Brainwave Scanner to be a servant of Cobra. A battle ensues. <Link to="/character-bios/StormShadow">Storm Shadow</Link> stabs <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> through the thigh with his sword, and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> knocks <Link to="/character-bios/StormShadow">Storm Shadow</Link> unconscious with a non-lethal strike to the head.
          </p>
          <p>
            Scarlett patches <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' wound and carries him over her shoulder so that they can complete their mission (Issue #158). Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> reach the inner chamber, where they confront Cobra's inner circle: a battle-armored <Link to="/character-bios/CobraCommander">Cobra Commander</Link>, Destro, Dr. Mindbender, and a brainwashed <Link to="/character-bios/Billy">Billy</Link> and <Link to="/character-bios/Baroness">Baroness</Link>. A battle ensues. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> removes and destroys the helmet of <Link to="/character-bios/CobraCommander">Cobra Commander</Link>'s battle armor, disabling the armor.
          </p>
          <p>
            The two disengage and head toward <Link to="/character-bios/Duke">Duke</Link>'s position. Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> run into a wave of B.A.T.s.  <Link to="/character-bios/StormShadow">Storm Shadow</Link>, now free from the effects of the Brainwave Scanner, arrives to help. The B.A.T.s come between Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. <Link to="/character-bios/StormShadow">Storm Shadow</Link> destroys several B.A.T.s and grabs Scarlett as <Link to="/character-bios/Billy">Billy</Link>, the <Link to="/character-bios/Baroness">Baroness</Link>, and Dr. Mindbender overpower the injured <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. <Link to="/character-bios/StormShadow">Storm Shadow</Link> carries Scarlett as he jumps out of the castle’s window with her  (Issue #159).
          </p>
          <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is subjected to the Brainwave Scanner and becomes a loyal Cobra agent. Out of the Silent Castle, <Link to="/character-bios/StormShadow">Storm Shadow</Link> steals a car (and later a Scotter from a disguised <Link to="/character-bios/Zartan">Zartan</Link>) and takes Scarlett to the Borovian International Airport, where he surrenders to <Link to="/character-bios/Duke">Duke</Link>. Scarlett tells <Link to="/character-bios/Duke">Duke</Link> that <Link to="/character-bios/StormShadow">Storm Shadow</Link> claims the Brainwave Scanner programming has worn off and he is no longer under the control of Cobra (Issue #160).
          </p>
          <p>
            The Joes take <Link to="/character-bios/StormShadow">Storm Shadow</Link> to the Pit III, where he is held in custody as a prisoner. The Joes soon discover they cannot contain an Arashikage ninja, as <Link to="/character-bios/StormShadow">Storm Shadow</Link> displays that he has free range of the facility (Issue #161). One night, <Link to="/character-bios/StormShadow">Storm Shadow</Link> escapes the Pit through the water pipe, arriving at the water tower. He is determined to free <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> from the effects of the Brainwave Scanner.
          </p>
          <p>
            When <Link to="/character-bios/StormShadow">Storm Shadow</Link> passes the outer fence, he is confronted by Scarlett and Spirit. Scarlett knows <Link to="/character-bios/StormShadow">Storm Shadow</Link> is seeking to find and free <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> from the effects of the Brainwave Scanner. She tells <Link to="/character-bios/StormShadow">Storm Shadow</Link>, "You find him and you need help on extraction, you call me, you understand?"
          </p>
          <p>
            Spirit tosses <Link to="/character-bios/StormShadow">Storm Shadow</Link> a backpack and tells him it contains a change of clothes and cash, which the Joes pooled together (Issue #163). <Link to="/character-bios/StormShadow">Storm Shadow</Link> finds <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and uses the Arashikage mindset to break him free from the effects of the Brainwave Scanner (Issue #164). <Link to="/character-bios/StormShadow">Storm Shadow</Link> and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> join forces, capture <Link to="/character-bios/Billy">Billy</Link>, and take him to Dr. Mindbender's lab in Broca Beach, where they free him from the Brainwave Scanner's effects (Issue #165). <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is later reunited with Scarlett.
          </p>
        </section>

        <section className="profile-block">
          <h2 className="profile-block-title">Reactivation of the Motor Pool: Sean Collins Joins the Joes</h2>
          <img src={scarlett18} alt="Scarlett and Snake Eyes reunite with Sean Collins" className="profile-block-img" />
          <p>
            The Motor Pool of the Chaplain's Assistant School at Fort Wadsworth, the original location of the Pit, is reactivated. Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and a core group of Joes, which includes <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/Clutch">Clutch</Link>, <Link to="/character-bios/RockRoll">Rock 'n Roll</Link>, <Link to="/character-bios/Steeler">Steeler</Link>, and <Link to="/character-bios/CoverGirl">Cover Girl</Link>, are reassigned there.
          </p>
          <p>
            Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> are assigned to pick up groceries for an upcoming weekend barbeque at the Motor Pool. On their way back from the market, they drive by the old Collins family home. They see a young soldier in dress blues standing outside, looking at the house. The soldier is <Link to="/character-bios/SeanCollins">Sean Collins</Link>.
          </p>
          <p>
            Scarlett stops the vehicle and they reconnect with <Link to="/character-bios/SeanCollins">Sean Collins</Link>. <Link to="/character-bios/SeanCollins">Sean</Link> tells <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> he kept every letter <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> wrote him. <Link to="/character-bios/SeanCollins">Sean</Link> says he stopped writing because he became busy with Ranger, Airborne, and Special Forces schools and overseas deployments. <Link to="/character-bios/SeanCollins">Sean</Link> looks at the house, reflects on the past, and says this is where they found redemption in life.
          </p>
          <p>
            Scarlett convinces <Link to="/character-bios/SeanCollins">Sean</Link> to revisit the home by pretending that the three of them are inspectors checking on possible hazardous residues from an underground storage bunker for chemical and biological weapons at the fort. The three meet the family living at the house, and <Link to="/character-bios/SeanCollins">Sean</Link> sneaks away and explores the hidden Cobra area in the basement. <Link to="/character-bios/SeanCollins">Sean</Link> discovers the room is actively used and that the family members are Cobra agents.
          </p>
          <p>
            After their visit to the house, <Link to="/character-bios/SeanCollins">Sean</Link> accompanies Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> back to the Motor Pool, where they meet with <Link to="/character-bios/Stalker">Stalker</Link> and <Link to="/character-bios/Clutch">Clutch</Link>. They discuss <Link to="/character-bios/SeanCollins">Sean</Link>'s military service, and Scarlett asks <Link to="/character-bios/SeanCollins">Sean</Link> to request a transfer to the Chaplain's Assistant Motor Pool. She tells him that they will make sure <Link to="/character-bios/Duke">Duke</Link> and <Link to="/character-bios/Hawk">Hawk</Link> give <Link to="/character-bios/SeanCollins">Sean</Link> priority (Issue #206).
          </p>
          <p>
            <Link to="/character-bios/SeanCollins">Sean</Link> is accepted into G.I. Joe. His orders show that he is to be assigned as part of an instructor cadre at a training facility in Texas. Unbeknownst to <Link to="/character-bios/SeanCollins">Sean</Link>, his true orders are to report to the Pit III in Utah. <Link to="/character-bios/Clutch">Clutch</Link> drives <Link to="/character-bios/SeanCollins">Sean</Link> to the C-130, and the aircraft lands at Fort Greer in Utah. There, <Link to="/character-bios/SeanCollins">Sean</Link> is greeted by <Link to="/character-bios/Duke">Duke</Link>, <Link to="/character-bios/LadyJay">Lady Jaye</Link>, and <Link to="/character-bios/Roadblock">Roadblock</Link>. He is told he has been accepted as a Joe, and <Link to="/character-bios/Roadblock">Roadblock</Link> gives him the code name Throwdown (Issue #209).
          </p>
        </section>

        <section className="profile-block">
        <h2 className="profile-block-title">Snake Eyes' Death</h2>
        <img src={scarlett9} alt="Snake Eyes' sacrifice at the Pit" className="profile-block-img" />
        <p>
            In a battle at the Pit, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> sacrifices himself, catching a live grenade and throwing himself and the recently resurrected Serpentor off a ledge, killing them both (Issue #213). To keep Cobra from gaining an advantage from knowledge of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' death, <Link to="/character-bios/SeanCollins">Sean Collins</Link> takes on his mantle, appearing publicly alongside Scarlett in his place.
        </p>
        <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' death deeply affects Scarlett. Spending her days with Sean stirs up memories of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>.  Riding the Staten Island Ferry with Sean brings back memories of the trips she once took with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. One day, as Sean stands by the rail, Scarlett looks up with tears in her eyes, overcome by memories of her lost love. She asks him to stay there a moment longer, so she can remember him (Issue #217).
        </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Keeping Up the Appearance of Snake Eyes</h2>
          <img src={scarlett19} alt="Scarlett and Sean Collins keep up the appearance that Snake Eyes is alive" className="profile-block-img" />
          <p>
            To keep up the appearance that <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> is still alive, Scarlett and <Link to="/character-bios/SeanCollins">Sean Collins</Link> spend a lot of time together, mirroring the activities Scarlett did with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> when he was alive. Scarlett has the same mask maker she used to create <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' latex masks make similar masks for <Link to="/character-bios/SeanCollins">Sean</Link>, allowing him to appear in public while covering his scars (Issue #255).
          </p>
          <p>
            Scarlett and <Link to="/character-bios/SeanCollins">Sean</Link> become close. Scarlett sees <Link to="/character-bios/SeanCollins">Sean</Link> as a friend, and at times the sight of <Link to="/character-bios/SeanCollins">Sean</Link> stirs up painful memories of her lost lover. In a letter to his <Link to="/character-bios/Wade">father</Link>, <Link to="/character-bios/SeanCollins">Sean</Link> writes that Scarlett feels like an alternative mother to him. He writes that it must be painful for Scarlett to see him wearing the suit and swords of her dead lover, but she never says a word (Issue #292).
          </p>
        </section>

        <section className="profile-block">
        <h2 className="profile-block-title">Snake Eyes' Return</h2>
        <img src={scarlett10} alt="Snake Eyes' return to G.I. Joe" className="profile-block-img" />
        <p>
            During a battle on Cobra Island, aboard a C-130, Scarlett intercepts a transmission from the Cobra lab: Dr. Mindbender has brought back the real <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and he is fighting his way through the facility. Scarlett and <Link to="/character-bios/Stalker">Stalker</Link> parachute out of the C-130 to find him.
        </p>
        <p>
            On the ground, Scarlett and <Link to="/character-bios/Stalker">Stalker</Link> meet up with <Link to="/character-bios/StormShadow">Storm Shadow</Link> and <Link to="/character-bios/Wade">Wade Collins</Link>, who are locked in a firefight with Vipers. The W.H.A.L.E. hovercraft arrives, forcing the Vipers to retreat, and Scarlett, <Link to="/character-bios/Stalker">Stalker</Link>, <Link to="/character-bios/StormShadow">Storm Shadow</Link>, and Wade board it. The W.H.A.L.E. heads for the Cobra lab.
        </p>
        <p>
            The W.H.A.L.E. breaches the lab, where the Joes find <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> battling Vipers. The W.H.A.L.E. opens fire with its heavy machine guns, laying waste to the Vipers. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> boards the hovercraft and removes his mask. He says "Scarlett" — his vocal cords now undamaged — and the two embrace. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> rejoins G.I. Joe and resumes his relationship with Scarlett (Issue #300).
        </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">A Night Attack in the High Sierras</h2>
          <img src={scarlett14} alt="Scarlett and Snake Eyes fight the Blue Ninja at their cabin" className="profile-block-img" />
          <p>
            Following <Link to="/character-bios/Wade">Wade Collins</Link>' funeral, Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> return to their cabin in the High Sierras to rekindle their relationship. While they are cooking dinner, the couple receives a visitor: a mother wolf and her pup. The mother wolf drops the pup off. Scarlett says, "It's one of Timber's progeny, bearing a gift or maintaining a pact created years ago... Take him, Snake Eyes." <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and Scarlett adopt the pup, who becomes the newest <Link to="/character-bios/Timber">Timber</Link> (Issue #302).
          </p>
          <p>
            In the middle of the night, <Link to="/character-bios/Timber">Timber</Link> barks, alerting Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> to a threat outside. Both of them are already aware of it. Six Blue Ninja cyborgs enter the cabin and cut apart the bed, finding it empty. Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> are hiding in the rafters. They catch the Blue Ninja off guard and attack, cutting them down. One of the cyborgs activates kamikaze mode and explodes (Issue #303).
          </p>
          <p>
            Scarlett and <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> use the tomato sauce from an MRE as blood, faking their deaths on the cyborgs' video feed (on the other side, Serpentor Khan and Dr. Mindbender believe they are dead). They call the Pit, and the Tomahawk, piloted by <Link to="/character-bios/WildBill">Wild Bill</Link> and Lift Ticket, soon arrives. The tech team aboard to collect the Blue Ninja parts is Mainframe, Airtight, and Black Hat (Issue #304).
          </p>
        </section>

                <section className="profile-block">
          <h2 className="profile-block-title">Dr. Venom's Easter Egg Strikes in the High Sierras</h2>
          <img src={scarlett20} alt="Scarlett is attacked by Snake Eyes when the Easter Egg is activated" className="profile-block-img" />
          <p className="italics">
            Many years ago, in the early days of the team, Scarlett, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, and Zap were captured by Cobra and taken to Springfield. Scarlett and Zap were taken to a holding cell, whereas <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> was taken to <Link to="/character-bios/Venom">Dr. Venom</Link>'s laboratory underneath Video World, where he was hooked up to the Brainwave Scanner. <Link to="/character-bios/Venom">Dr. Venom</Link> planted an Easter Egg deep inside <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' mind, where it would stay dormant until activated. Once activated, the Easter Egg would make <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> an agent of Cobra.
          </p>
          <p className="italics">
            Years later, Dr. Mindbender, working with Alpha-001 on Cobra Island, becomes aware of the Easter Egg as images of the attic of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' mind flash on the Brainwave Scanner's screen. Dr. Mindbender realizes what the images are. Dr. Mindbender and Alpha-001 access <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>' memories inside the Brainwave Scanner and find the Easter Egg. They activate it, triggering the Easter Egg inside the minds of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, <Link to="/character-bios/Dawn">Dawn Mareno</Link>, and <Link to="/character-bios/SeanCollins">Sean Collins</Link>, who all share the same memories, via the Brainwave Scanner (Issue #329).
          </p>
          <p>
            Scarlett is with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> and <Link to="/character-bios/Timber">Timber</Link> in their cabin in the High Sierras when the Easter Egg is activated. A powerful storm that night has interrupted communications with the Pit. While Scarlett is eating dinner with <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>, the Easter Egg activates. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> screams, puts his hand over his face, and yells at her to run (Issue #329).
          </p>
          <p>
            <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> puts his mask on and draws his sword, to Scarlett's shock. He attacks her, and she flees the cabin. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> chases after Scarlett, with <Link to="/character-bios/Timber">Timber</Link> in pursuit of <Link to="/character-bios/SnakeEyes">Snake Eyes</Link>. Scarlett flees, slips, and falls down a slope, landing in front of a grizzly bear. The bear attacks the unarmed Scarlett. While this is occurring, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> enters the attic of his mind, finds the Easter Egg, and destroys it, breaking free from its control.
          </p>
          <p>
            <Link to="/character-bios/Timber">Timber</Link> jumps toward the bear to protect Scarlett. The bear tosses <Link to="/character-bios/Timber">Timber</Link> aside and wounds Scarlett, striking her arm. <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> arrives, jumps on the bear, and drives his sword through the bear's skull, killing it. In the rain, <Link to="/character-bios/SnakeEyes">Snake Eyes</Link> embraces the wounded Scarlett, with <Link to="/character-bios/Timber">Timber</Link> watching nearby (Issue #330).
          </p>
        </section>

        <section className="profile-notes">
          <h2 className="profile-notes-title">Notes from the Field</h2>
          <p>
            Larry Hama based the personalities of his ARAH characters on real people, giving each one a distinct voice. Scarlett is based on Mr. Hama's wife. In interviews, Mr. Hama has noted that he received a large portion of his fan mail from women, much of it praising his writing for the prominent and positive roles the female characters play in the comics.
          </p>
          <p>
            During the Marvel run (1982–1994), two figures of Scarlett were produced: her original figure (a <a href="https://www.yojoe.com/action/82/scarlett.shtml" target="_blank" rel="noopener noreferrer">1982 straight-arm version</a> and a <a href="https://www.yojoe.com/action/83/scarlett1p5.shtml" target="_blank" rel="noopener noreferrer">1983 swivel-arm version</a>) and her <a href="https://www.yojoe.com/action/93/scarlett2.shtml" target="_blank" rel="noopener noreferrer">1993 Ninja Force figure</a>. Scarlett was depicted in her Ninja Force outfit from Issue #135 through the end of the Marvel run (Issue #155); afterward, she has been shown wearing her original uniform or variations of it.
          </p>
          <p>
            Both Scarlett's original file card and her Ninja Force file card list her rank as E-5 (Sergeant or Specialist 5*). When Scarlett is wearing her dress uniform in the early issues (Issues #2 and #22), no sergeant stripes appear. Thus, I suspect she was a Spec. 5 in the early issues. In Issue #33, <Link to="/character-bios/Austin">General Austin</Link> promotes Scarlett — along with <Link to="/character-bios/RockRoll">Rock 'n Roll</Link>, <Link to="/character-bios/Breaker">Breaker</Link>, <Link to="/character-bios/Zap">Zap</Link>, <Link to="/character-bios/Grunt">Grunt</Link>, Short-Fuze, <Link to="/character-bios/Stalker">Stalker</Link>, and <Link to="/character-bios/Flash">Flash</Link> — to the next pay grade, assigning them administrative duties as the team grows. This puts Scarlett's current rank at E-6 (Staff Sergeant).
          </p>
          <p className="profile-notes-footnote">
            *The ranks of Specialist 5 and Specialist 6 were phased out in 1985. Personnel holding these ranks were laterally promoted to the corresponding "hard stripe" rank — Specialist 5s became Sergeants, and Specialist 6s became Staff Sergeants. Specialist ranks were originally created to allow enlisted personnel to advance in pay grade without taking on the responsibilities of a non-commissioned officer (NCO). Thus, Specialist 5s and Specialist 6s were not considered NCOs and took orders from Corporals (E-4) and higher ranks.
          </p>
        </section>
                
        <div className="profile-back-row">
          <Link to="/character-bios" className="btn">Back to Character Bios</Link>
        </div>

      </div>
    </main>
  );
};

export default Scarlett;
