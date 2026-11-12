// Migrated from Twine passage "SlaveInfo2".
import { el, html, s, text } from '../../api';

export const meta = { name: 'SlaveInfo2', tags: [] };

export default function p_SlaveInfo2() {
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h2>- SLAVE KEEPER\'S INFORMATION -</h2></center><hr color="black">');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'questright' }, () => {
        if (s.event1 === true) {
          html(
            ' While pondering over possible future servants, you ask the syndicate’s slave keeper about the blonde teenager’s background and previous experience. <br>' +
              '<br>' +
              ' She looks both innocent and scared, like a frightened animal, probably ignorant about what real slavery means.  <br>' +
              '<br><b>Slave keeper:</b> <em>' +
              'This fair beauty comes from Robert’s big mansion. You know, one of the timber barons close to Prometheus lake? <br>' +
              '<br>' +
              " She worked with cleaning duties mostly, and other stuff that comes with maintainin' a household. But she didn't sleep with her master. Robert never touched his slaves from what I've heard. He was loyal to his wife. And look what that got him? Bankruptcy! <br>" +
              '<br> Lovisa is a <b>shy and caring</b>' +
              ' young woman. She doesn’t like to express herself and will be fairly easy to persuade.  <br><br>' +
              ' This girl is a <strong>VIRGIN</strong>. <br><br>An above-average knowledge about <b>' +
              'Academics, Science and Domestic skills</b>.  <br><br>Weak and lacking in <b>martial prowess.</b>' +
              ' </em> ',
          );
        }
        text(' ');
        if (s.event2 === true) {
          html(
            ' You ask the syndicate’s official slave keeper about the angry-looking, brown-haired teenager’s background and previous work.<br>' +
              '<br> Her cockiness is so strong that it seeps through in every glance she throws at you.  <br><br>' +
              '<b>Slave keeper:</b> <em>' +
              "I’ve had to stop the soldiers from gang-bangin’ this young girl several times! She’s really hated by our men. We caught her tryin' to steal from one of our caravans. Her crew previously made hits against our supply lines, and actually killed a few o' our blokes. I hope her buyer teaches the bitch a lesson! <br>" +
              '<br>' +
              ' She’s obviously been a thief all her life and lived on the streets as an orphan before getting herself involved with criminal scum. <br>' +
              '<br> Rebecca is a <b>proud girl</b>' +
              ' that will not comply easily. Used to a hard life so expect no concessions anytime soon. <br><br>' +
              'Possesses no <b>domestic skills</b> to speak of. <br><br>' +
              'Fairly strong for her petite frame, and sufficiently trained in <b>melee combat</b>' +
              ' to manage herself in a low to medium level fight. </em> ',
          );
        }
        text(' ');
        if (s.event3 === true) {
          html(
            " You ask the slave keeper about Amelia's past life and what kind of experiences she might have attained during her years as a slave.<br>" +
              '<br>' +
              " Everything around the girl is tidy and neat. She moves with a carefulness that's only found in trained servants.  <br>" +
              '<br><b>Slave keeper:</b> <em>' +
              "This is a real treasure, and you're fortunate to have the opportunity to lay yer' hands on her. She entered slavery voluntarily at the age of 19 and has since served with two former masters. They used her mostly for household duties, but also as a concubine. Her latest owner, Jangor Peltier, died of a heart attack and his estate with all its possessions merged with us after the council annexed it.</em>" +
              '<br><br><em> Knows a lot about <b>domestic work.</b><br><br> Has some basic <b>academic skills</b>' +
              ' but nothing impressive.<br><br> Has intermediate experience in <b>oral and vaginal sex</b>.<br><br>' +
              ' No <b>martial skills</b> to speak of, but a fairly good <b>dancer</b>' +
              '. Trained as an acrobat during her early teens. </em> ',
          );
        }
        text(' ');
        if (s.event4 === true) {
          html(
            " You ask the slave keeper about the beautiful, blonde-haired woman's earlier life and achievements. <br>" +
              '<br>' +
              " There's something special about her. She's got that vibe of sophistication that very few girls have, almost looking like a noblewoman on an old-world commercial billboard. <br>" +
              '<br><strong>Slave keeper: </strong><em>' +
              "This is a wannabe popstar. Her vocals are exquisite, so there's really good material to work on here if ya' want her performin' in front of guests. <br>" +
              '<br>' +
              "  She was a lover to this guy we've been huntin' for several years, a cult leader, so all his followers merged with us after we attacked his jungle village, close to Beryll mountains.</em>" +
              '<br><br><em> No experience with <b>domestic work.</b><br><br> No <strong>academic skills</strong>' +
              ' that are worth mentioning.<br><br> Good at <strong>dancing</strong> and <strong>acrobatics</strong>' +
              '.<br><br> Has decent <strong>melee</strong> and <strong>survival skills</strong>. </em> ',
          );
        }
        text(' ');
        if (s.event5 === true) {
          html(
            " You ask the slave keeper about the hot-headed Latina girl and how she'd fit in a household like yours. <br>" +
              "<br> Her cocky stare and reckless attitude tell you that she's not used to following commands. <br>" +
              '<br><strong>Slave keeper:</strong> <em>' +
              "We purchased this little lady at a skyguard prisoner's auction. She's a former servant or relative to a successful smuggler from the Latino districts in Watery Eyes. Well, that smuggler's also \"former\", considerin' he went down in a hail of bullets!</em>" +
              '<br><br><em> No <b>domestic skills</b> to speak of.<br><br> Has some basic <b>academic skills</b>' +
              ' but nothing impressive.<br><br> Has intermediate experience in <b>oral sex</b>.<br><br>' +
              " Fairly good <strong>melee skills</strong> but nothing that'd impress a professional soldier. </em> ",
          );
        }
        text(' ');
        if (s.event6 === true) {
          html(
            " You ask the slave keeper about the silent, bright-looking young girl that's made a home for herself in one of the small rooms.  <br>" +
              '<br>' +
              ' Her innocent face and delicate facial features frame a pair of eyes that know more than her youthful appearance suggests. <br>' +
              '<br><strong>Slave keeper:</strong> <em>' +
              "Oh, yeah, this young lady's a popular attraction among our soldiers. Good thing I'm watchin' over her! This is Averil, of the English tribes in Procoms. We bought her from a prison camp, where she's supposedly stayed for a few years.  <br>" +
              '<br>' +
              " Was a student at the academy in 'er early teens. Something happened that eventually put her in that camp. Dunno what it was, though.</em>" +
              '<br><br><em> Knows very little about <b>domestic work.</b><br><br> Exceptionally <strong>' +
              'intelligent</strong>.<br><br> Has great <strong>Academic</strong> and <strong>' +
              'Scientific skills</strong>.<br><br>' +
              ' Is stronger than she looks, and packs an impressive punch, making her adept in <strong>' +
              'melee combat.</strong> </em> ',
          );
        }
      });
      el('div', { class: 'questleft' }, () => {
        if (s.state === 0) {
          html(' <img src="Pics/Interiors/char/slavehandler.png"> ');
        } else {
          html(' <img src="Pics/Interiors/char/slavehandler.png">');
        }
      });
    });
  });
}
