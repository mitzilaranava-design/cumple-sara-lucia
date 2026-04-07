import "../styles/Birthday.css";

import MusicEqualizer     from "../components/MusicEqualizer";
import { AUDIO_SRC }      from "../data/birthday";
import BirthdayCover      from "../components/birthday/BirthdayCover";
import BirthdayInvite     from "../components/birthday/BirthdayInvite";
import BirthdayParents    from "../components/birthday/BirthdayParents";
import BirthdayGodmother  from "../components/birthday/BirthdayGodmother";
import BirthdayDate       from "../components/birthday/BirthdayDate";
import BirthdayAgenda     from "../components/birthday/BirthdayAgenda";
import BirthdayChurch     from "../components/birthday/BirthdayChurch";
import BirthdayVenue      from "../components/birthday/BirthdayVenue";
import BirthdayRSVP       from "../components/birthday/BirthdayRSVP";
import BirthdayDresscode  from "../components/birthday/BirthdayDresscode";
import BirthdayFarewell   from "../components/birthday/BirthdayFarewell";

export default function BirthdayPage() {
  return (
    <div className="app">
      <MusicEqualizer src={AUDIO_SRC} />
      <BirthdayCover />
      <BirthdayInvite />
      <BirthdayParents />
      <BirthdayGodmother />
      <BirthdayDate />
      <BirthdayAgenda />
      <BirthdayChurch />
      <BirthdayVenue />
      <BirthdayRSVP />
      <BirthdayDresscode />
      <BirthdayFarewell />
    </div>
  );
}
