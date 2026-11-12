// Migrated from Twine passage "MailTexts".
import { el, html, include, s, show, t, text } from '../../api';

export const meta = { name: 'MailTexts', tags: [] };

export default function p_MailTexts() {
  el('div', { class: 'letterbox' }, () => {
    if (s.action === 1) {
      text(' Dear Mr. ');
      show(s.pcLastName, '$pcLastName');
      html(
        ',<br><br>' +
          ' I am writing to you regarding a very delicate family matter that I believe you could help me solve. <br>' +
          '<br>' +
          ' My apologies for the lack of additional information, but I hope that you can respect the level of discretion I am trying to withold about this special affair. <br>' +
          '<br>' +
          " I invite you to my household on Golden Trout Lane, in Crow's End, to discuss the circumstances in greater detail. It is my sincere hope that you could call on me as soon as possible. <br>" +
          '<br> Miss Leia Winton ',
      );
      if (s.oldone2 === 1) {
        s.oldone2 = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' Hey, ');
      show(s.pcFirstName, '$pcFirstName');
      html(
        ', my man!<br><br>' +
          " We should meet up and party sometime! I know you got that sweet Redhaven house now and all so there's no escaping the Budman! <br>" +
          "<br> And you're always welcome to my Casa if you feel like drinking a few beers or something. <br>" +
          "<br> Bud Walton (Walton's Weaponstore) ",
      );
      if (s.merce6love <= 5) {
        s.merce6love = 8;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      text(' Dear Mr. ');
      show(s.pcLastName, '$pcLastName');
      html(
        ',<br><br>' +
          " I'm sending this letter to inform you that Skyguard Patrol P13 has recently found a runaway slave that's registered at your household. <br>" +
          '<br> RN: Fe-B68-D3-1983 <br><br>' +
          ' The female can be collected at Hamilton Jail between 6 a.m. and 10 p.m.  <br><br>' +
          " You're required to pay a handler's fee of $150 (one-hundred-and-fifty dollars) to release her from her assigned bondsman. <br>" +
          '<br> Captain Jean Deverringer ',
      );
      if (s.quest_bro === 4) {
        html('<br><br><center><div class="blink_me"><strong>Journal updated!</strong></div></center>');
        s.quest_bro = 5;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      html(
        '<div class="future"> <center>A CALL TO IKAANOS\' ABLE-BODIED CITIZENS! <br><br>' +
          " Westside Assembly plant is looking for skilled engineers and warehouse workers that want to earn their upkeep at one of Ikaanos' safest industrial complexes. <br>" +
          '<br> Free coffee and a minimum wage of $45 dollars guaranteed! <br>' +
          'No previous experience needed. <br><br> Join our team today in Westside Heights! </center> <br><br>' +
          '<br><br><br><br><br> <div class="opac">' +
          ' W.A.P. is not responsible for any bodily harm caused by inattentiveness. </div> </div>',
      );
      delete s.facgreet;
    }
    text(' ');
    if (s.action === 5) {
      el('div', { class: 'tex15px' }, () => {
        el('center', {}, () => {
          text(' Dear ');
          show(s.pcFirstName, '$pcFirstName');
          text('!');
        });
        html(
          '<br>' +
            " I hope all is well with you, despite your brother's disappearance and everything revolving around that man's doings for the past three years.  <br>" +
            '<div class="tex10px"><br></div>' +
            " Things are great here in New Tokyo, where we've decided to rebuild the winery and start up the old family business again. A business unrelated to slavery, which I hope is a path you'll not take up now that you're ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          "'s big man in Ikaanos. Your brother did well in showing everyone how wasteful such a business can be. <br>" +
            '<div class="tex10px"><br></div>' +
            " Talking about waste. My brother, that is, your father, trusted me with some information that was to be kept away from your brother Joseph. He was very strict on that point. It's information about a vault, where he has hidden something that was meant for you, and you only. He said that every information you need would be in a News Article at Town Hall. Number GLP554210. Whatever that means. <br>" +
            '<div class="tex10px"><br></div><em>"Uncle Adam"</em><br><div class="tex10px"><br></div>' +
            ' P.S. Will send a batch of Tokyo wine after our first harvest! ',
        );
        if (s.enstart === 2) {
          s.enstart = 3;
        }
      });
    }
    text(' ');
    if (s.action === 6) {
      el('div', { class: 'tex17px written' }, () => {
        text(' To Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          '!<br><br>' +
            ' I hereby invite you to a special session at The Velvet Room. Your discretion is appreciated – come alone, well-dressed and ask for me at the bar.<br>' +
            "<br> I'll provide you with more details on location. <br><br> Madame Eleonore Stuckey ",
        );
      });
      if (s.quest_velve === undefined) {
        html(
          '<br><br><div class="blink_me"> <center>Conversation options unlocked!<br>' +
            '(Dockgrave Tavern &gt; The Velvet Room)</center> </div>',
        );
        s.quest_velve = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 7) {
      text(' Dear Mr. ');
      show(s.pcLastName, '$pcLastName');
      html(
        ', <br><br>' +
          ' You don’t yet know me, but I have a proposal you might find interesting. The details are too sensitive to be discussed here, so I’d like to speak in person. My name is Major Sera Valkess, formerly of the Ikaanos Skyguard. There’s an old Skyguard outpost in the Outer Marston Swamps district, you can find me there. <br>' +
          '<br> Sincerely, <br><br> Major Sera Valkess, Ikaanos Skyguard, Third Regiment, Retired ',
      );
      if (s.quest_sera === undefined) {
        html('<br><br><br>');
        s.quest_sera = 1;
        t.questname = 'Fort Sera';
        include('QuestStart');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 8) {
      text(' To Mr. ');
      show(s.pcLastName, '$pcLastName');
      html(
        ', <br><br>' +
          ' I\'ve heard about your recent endeavors in the "security department" and would like to hire your expertise for a relatively straight-forward mission. I request an absolute discretion in this matter.  <br>' +
          "<br> Ask for me at Tumbleweed Avenue 3, The Palace District - as soon as you're available.<br><br>" +
          ' Sincerely, <br><br> Amir Hasan ',
      );
      if (s.quest_ai === undefined) {
        html('<br><br><br>');
        s.quest_ai = 1;
        t.questname = 'In the name of God';
        include('QuestStart');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 9) {
      text(' To Mr. ');
      show(s.pcLastName, '$pcLastName');
      html(
        '! <br><br>' +
          ' I need your help in another delicate matter. Meet me at The Old Court House in Stokke Hills after 8 p.m. <br>' +
          '<br>Travel alone or with a very limited number of followers. <br><br> Best regards, A.H. ',
      );
      if (s.quest_ai === 6) {
        html('<br><br><br>');
        s.quest_ai = 7;
        html('<center> <div class="blink_me"><strong>Journal updated!</strong></div> </center>');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 10) {
      el('div', { class: 'written' }, () => {
        text(' Mr, ');
        show(s.pcLastName, '$pcLastName');
        html(
          ',<br>' +
            ' I hereby invite you to join me for dinner at The Golden Dragon. A discrete party is preferred. Best would be if you could come alone.  <br>' +
            '<br> You can find me in the Dravian lounge after 6 pm.  <br><br> Professor Wolf ',
        );
        if (s.oldone4 === 4) {
          html('<br><br>');
          s.oldone4 = 5;
          s.missiontake = true;
          html('<div class="blink_me"> <strong>Journal updated!</strong> </div>');
        }
      });
    }
    text(' ');
    if (s.action === 11) {
      el('div', { class: 'written' }, () => {
        t.last = s.pcLastName + 'son';
        text(' Hello Mr, ');
        show(t.last, '_last');
        html(
          " I am one of Professor Wolf students. We need to speak as soon as possible. Can you meet me at the Deijin Gardens tonight at eight o' clock? <br>" +
            '<br> Aurora ',
        );
        if (s.oldone4 === 16) {
          html('<br><br>');
          s.oldone4 = 17;
          s.missiontake = true;
          html('<div class="blink_me"> <strong>Journal updated!</strong> </div>');
        }
      });
    }
    text(' ');
    if (s.action === 12) {
      el('div', { class: 'written' }, () => {
        show(s.mctitle, '$mctitle');
        html(
          '<br>' +
            " You are hereby invited to a casual dinner at The Golden Dragon. There's only one seat available so you must come alone. <br>" +
            '<br> My mistress will be expecting your arrival at 4 pm (16:00) tonight. <br><br> Chima ',
        );
        if (s.quest_smr === 25) {
          html('<br><br>');
          s.quest_smr = 26;
          include('Journal');
          text(' ');
        }
      });
    }
    text(' ');
    if (s.action === 13) {
      el('div', { class: 'written' }, () => {
        html(
          ' Hello handsome!  <br>' +
            " Please meet me at The Palace as soon as you read this letter. I'll be at the usual place. We have something exciting coming up, as you might already know. <br>" +
            '<br> Arizone Adler ',
        );
        s.arriletter = true;
      });
    }
    text(' ');
    if (s.action === 14) {
      el('div', { class: 'written' }, () => {
        text(' Honorable ');
        show(s.mctitle, '$mctitle');
        html(
          '! <br>' +
            " I'd like to invite you to a meeting at The Old City Hall in The Palace district as soon as you're available. Please arrive in a discrete manner - preferably alone. <br>" +
            '<br> Hawaii Adler ',
        );
      });
      html('<br><br>');
      s.missiontake = true;
      html(
        '<div class="blink_me"> <center> <strong>NEW POI ADDED!<br>(The Palace &gt; Old City Hall)</strong>' +
          ' </center> </div>',
      );
      s.hawaii = 1;
    }
    text(' ');
    if (s.action === 15) {
      el('div', { class: 'written' }, () => {
        text(' Dear ');
        show(s.mctitle, '$mctitle');
        html(
          '! <br>' +
            " I'd like to invite you to dinner at the Golden Dragon at Crystal Hills, where we can discuss the recent expedition, its findings and what has transpired since your return. <br>" +
            "<br> I'll be awaiting you at 5 PM. <br><br> Iryna Wernadska ",
        );
      });
      html('<br><br>');
      s.missiontake = true;
      include('Journal');
      text(' ');
      s.quest_bro = 52;
      text(' ');
    }
  });
}
