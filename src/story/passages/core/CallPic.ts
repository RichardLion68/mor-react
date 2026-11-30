// Migrated from Twine passage "CallPic".
import { el, hovertip, image, imageLink, s, setup, show, t, text } from '../../api';

export const meta = { name: 'CallPic', tags: [] };

export default function p_CallPic() {
  text('  ');
  if (t.raanaLaraCallPicOwner === undefined) {
    t.raanaLaraCallPicOwner = null;
  }
  text(' ');
  if (t.call === 1) {
    text(' ');
    s.girlids = s.girlid;
    text(' ');
  }
  text(' ');
  if (t.vac === true && s.wopos !== 9) {
    text(' ');
    delete s.girlids;
    text(' ');
    image(setup.raanaLaraPortraitV1691(s.imgpath + 'AvGen/edu_goodsmall.png', t.raanaLaraCallPicOwner));
    text(' ');
  }
  text(' ');
  if (s.state === 0) {
    text(' ');
    if (s.girlids === 1) {
      t.img = 'C:/Telsior/Pics/Av1/';
    }
    text(' ');
    if (s.girlids === 2) {
      t.img = 'C:/Telsior/Pics/Av2/';
    }
    text(' ');
    if (s.girlids === 3) {
      t.img = 'C:/Telsior/Pics/Av3/';
    }
    text(' ');
    if (s.girlids === 4) {
      t.img = 'C:/Telsior/Pics/Av4/';
    }
    text(' ');
    if (s.girlids === 5) {
      t.img = 'C:/Telsior/Pics/Av5/';
    }
    text(' ');
    if (s.girlids === 6) {
      t.img = 'C:/Telsior/Pics/Av6/';
    }
    text(' ');
    if (s.girlids === 7) {
      t.img = 'C:/Telsior/Pics/Av7/';
    }
    text(' ');
    if (s.girlids === 8) {
      t.img = 'C:/Telsior/Pics/Av8/';
    }
    text(' ');
    if (s.girlids === 9) {
      t.img = 'C:/Telsior/Pics/Av9/';
    }
    text(' ');
    if (s.girlids === 10) {
      t.img = 'C:/Telsior/Pics/Av10/';
    }
    text(' ');
    if (s.girlids === 11) {
      t.img = 'C:/Telsior/Pics/Av11/';
    }
    text(' ');
    if (s.girlids === 12) {
      t.img = 'C:/Telsior/Pics/Av12/';
    }
    text(' ');
    if (s.girlids === 13) {
      t.img = 'C:/Telsior/Pics/Av13/';
    }
    text(' ');
    if (s.girlids === 14) {
      t.img = 'C:/Telsior/Pics/Av14/';
    }
    text(' ');
    if (s.girlids === 15) {
      t.img = 'C:/Telsior/Pics/Av15/';
    }
    text(' ');
    if (s.girlids === 16) {
      t.img = 'C:/Telsior/Pics/Av16/';
    }
    text(' ');
    if (s.girlids === 17) {
      t.img = 'C:/Telsior/Pics/Av17/';
    }
    text(' ');
    if (s.girlids === 18) {
      t.img = 'C:/Telsior/Pics/Av18/';
    }
    text(' ');
    if (s.girlids === 19) {
      t.img = 'C:/Telsior/Pics/Av19/';
    }
    text(' ');
    if (s.girlids === 20) {
      t.img = 'C:/Telsior/Pics/Av20/';
    }
    text(' ');
    if (s.girlids >= 21) {
      t.img = 'C:/Telsior/Pics/Av' + s.girlids + '/';
    }
    text(' ');
    if (s.girlids >= 100) {
      t.img = 'C:/Telsior/Pics/AvGen1/';
    }
    text(' ');
  } else {
    text(' ');
    if (s.girlids === 1) {
      t.img = 'Pics/Av1/';
    }
    text(' ');
    if (s.girlids === 2) {
      t.img = 'Pics/Av2/';
    }
    text(' ');
    if (s.girlids === 3) {
      t.img = 'Pics/Av3/';
    }
    text(' ');
    if (s.girlids === 4) {
      t.img = 'Pics/Av4/';
    }
    text(' ');
    if (s.girlids === 5) {
      t.img = 'Pics/Av5/';
    }
    text(' ');
    if (s.girlids === 6) {
      t.img = 'Pics/Av6/';
    }
    text(' ');
    if (s.girlids === 7) {
      t.img = 'Pics/Av7/';
    }
    text(' ');
    if (s.girlids === 8) {
      t.img = 'Pics/Av8/';
    }
    text(' ');
    if (s.girlids === 9) {
      t.img = 'Pics/Av9/';
    }
    text(' ');
    if (s.girlids === 10) {
      t.img = 'Pics/Av10/';
    }
    text(' ');
    if (s.girlids === 11) {
      t.img = 'Pics/Av11/';
    }
    text(' ');
    if (s.girlids === 12) {
      t.img = 'Pics/Av12/';
    }
    text(' ');
    if (s.girlids === 13) {
      t.img = 'Pics/Av13/';
    }
    text(' ');
    if (s.girlids === 14) {
      t.img = 'Pics/Av14/';
    }
    text(' ');
    if (s.girlids === 15) {
      t.img = 'Pics/Av15/';
    }
    text(' ');
    if (s.girlids === 16) {
      t.img = 'Pics/Av16/';
    }
    text(' ');
    if (s.girlids === 17) {
      t.img = 'Pics/Av17/';
    }
    text(' ');
    if (s.girlids === 18) {
      t.img = 'Pics/Av18/';
    }
    text(' ');
    if (s.girlids === 19) {
      t.img = 'Pics/Av19/';
    }
    text(' ');
    if (s.girlids === 20) {
      t.img = 'Pics/Av20/';
    }
    text(' ');
    if (s.girlids >= 21) {
      t.img = 'Pics/Av' + s.girlids + '/';
    }
    text(' ');
    if (s.girlids >= 100) {
      t.img = 'Pics/AvGen1/';
    }
    text(' ');
  }
  text(' ');
  if (s.girlids >= 100) {
    text(' ');
    if (s.state === 0) {
      text(' ');
      t.img = 'C:/Telsior/Pics/AvRan/Av' + s.girlids + '/';
      text(' ');
    } else {
      text(' ');
      t.img = 'Pics/AvRan/Av' + s.girlids + '/';
      text(' ');
    }
    text(' ');
  }
  text(' ');
  delete s.girlids;
  text(' ');
  if (t.call === 1) {
    text(' ');
    t.mastlove = s.masterlove;
    text(' ');
    t.scarefa = s.scarefactor;
    text(' ');
    t.happ = s.happiness;
    text(' ');
  }
  text(' ');
  if (t.call === 2) {
    text(' ');
    t.mastlove = s.avIn_masterlove;
    text(' ');
    t.scarefa = s.avIn_scarefactor;
    text(' ');
    t.happ = s.avIn_happiness;
    text(' ');
  }
  text(' ');
  if (t.try === 1) {
    text(' ');
    t.mastlove = 0;
    text(' ');
    t.scarefa = 55;
    text(' ');
    t.happ = s.avIn_happiness;
    text(' ');
  }
  text(' ');
  if (t.smallcall !== true && t.vac !== true && t.showsmall !== true && t.smallcall2 !== true) {
    text(' ');
    image(setup.raanaLaraPortraitV1691(t.img + 'edu_good.png', t.raanaLaraCallPicOwner));
    text(' ');
  }
  text('  ');
  if (t.smallcall === true && s.ver >= 10830 && t.smallcall2 !== true) {
    text(' ');
    if (t.callid <= 99) {
      text(' ');
      if (s.wopos === 1 && t.nointer !== true) {
        text(' ');
        hovertip(
          () => show(t.calln),
          () => {
            el('div', { class: 'lighthover' }, () => {
              if (t.callage <= 14) {
                text(' ');
                imageLink(s.imgpath + '/Av' + t.callid2 + '/edu_goodsmall_kid.png', 'Interact', () => {
                  s.c_npc = 'av' + t.callid;
                  s.nodel = true;
                });
                text(' ');
              } else {
                text(' ');
                imageLink(
                  setup.raanaLaraPortraitV1691(
                    s.imgpath + '/Av' + t.callid2 + '/edu_goodsmall.png',
                    t.raanaLaraCallPicOwner,
                  ),
                  'Interact',
                  () => {
                    s.c_npc = 'av' + t.callid;
                    s.nodel = true;
                  },
                );
                text(' ');
              }
            });
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          if (t.callage <= 14) {
            text(' ');
            image(s.imgpath + '/Av' + t.callid2 + '/edu_goodsmall_kid.png');
            text(' ');
          } else {
            text(' ');
            image(
              setup.raanaLaraPortraitV1691(
                s.imgpath + '/Av' + t.callid2 + '/edu_goodsmall.png',
                t.raanaLaraCallPicOwner,
              ),
            );
            text(' ');
          }
        });
      }
      text(' ');
    }
    text(' ');
    if (t.callid >= 100) {
      text(' ');
      if (s.wopos === 1 && t.nointer !== true) {
        text(' ');
        hovertip(
          () => show(t.calln),
          () => {
            el('div', { class: 'lighthover' }, () => {
              if (t.callage <= 14) {
                text(' ');
                imageLink(s.imgpath + 'AvRan/Av' + t.callid2 + '/edu_goodsmall_kid.png', 'Interact', () => {
                  s.c_npc = 'av' + t.callid;
                  s.nodel = true;
                });
                text(' ');
              } else {
                text(' ');
                imageLink(
                  setup.raanaLaraPortraitV1691(
                    s.imgpath + 'AvRan/Av' + t.callid2 + '/edu_goodsmall.png',
                    t.raanaLaraCallPicOwner,
                  ),
                  'Interact',
                  () => {
                    s.c_npc = 'av' + t.callid;
                    s.nodel = true;
                  },
                );
                text(' ');
              }
            });
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          if (t.callage <= 14) {
            text(' ');
            image(s.imgpath + 'AvRan/Av' + t.callid2 + '/edu_goodsmall_kid.png');
            text(' ');
          } else {
            text(' ');
            image(
              setup.raanaLaraPortraitV1691(
                s.imgpath + 'AvRan/Av' + t.callid2 + '/edu_goodsmall.png',
                t.raanaLaraCallPicOwner,
              ),
            );
            text(' ');
          }
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.smallcall2 === true && s.ver >= 10830) {
    text(' ');
    if (t.callid <= 99) {
      text(' ');
      if (t.callage <= 14) {
        text(' ');
        image(s.imgpath + '/Av' + t.callid + '/edu_goodsmall_kid.png');
        text(' ');
      } else {
        text(' ');
        image(
          setup.raanaLaraPortraitV1691(s.imgpath + '/Av' + t.callid + '/edu_goodsmall.png', t.raanaLaraCallPicOwner),
        );
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.callid >= 100) {
      text(' ');
      if (t.callage <= 14) {
        text(' ');
        image(s.imgpath + 'AvRan/Av' + t.callid + '/edu_goodsmall_kid.png');
        text(' ');
      } else {
        text(' ');
        image(
          setup.raanaLaraPortraitV1691(
            s.imgpath + 'AvRan/Av' + t.callid + '/edu_goodsmall.png',
            t.raanaLaraCallPicOwner,
          ),
        );
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
