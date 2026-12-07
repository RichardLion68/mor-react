// Household auto-buy of supplies (ropes, tendstims, ointment), run once a day from the day-end passage (OtherStuff).
// Ported from the Twine/SugarCube "AUTOBUY" snippet. The switches live on the Food page (HouseControl, s.action === 1):
//   s.ropeget, s.stimget, s.ointmentget  (1 = on, anything else = off)
// Each buys up to a target stock with whatever cash is on hand, and charges a small runner fee when you are away from the quarter.
import { s } from '../api';

const num = (v: unknown) => Number(v) || 0;

/** A runner has to fetch the goods when you are not in the quarter (s.quarter < 1 or unset). */
const away = () => s.quarter === undefined || num(s.quarter) < 1;

/**
 * The household's price for a crate of 20 tendstims: the shop's global price modifiers (GenBuy, event 11) without the
 * location-only ones (Roos/Aimee discounts), since supplies are ordered from home.
 */
export function stimCratePrice(): number {
  let price = 1000;
  if (s.background === 104) price -= 50;
  if (s.diff === 3) price += 300;
  if (s.worldstart === 2) {
    price += 250;
    if (num(s.days) >= 300) price += 200;
    if (num(s.days) >= 800) price += 300;
    if (num(s.days) >= 1200) price += 300;
  }
  const supply = num(s.stimcontrol?.[0] ?? 100);
  if (supply <= 10) price += 800;
  if (supply <= 50) price += 250;
  if (supply <= 100) price += 300;
  if (supply >= 151) price -= 200;
  const ik = s.faction?.ikaanos;
  if (ik) {
    if (ik.prosp <= 4) price += 1000;
    if (ik.prosp <= 14 && ik.prosp >= 5) price += 500;
    if (ik.control <= 4) price += 250;
    if (ik.prosp >= 75) price -= 200;
    if (ik.prosp >= 90) price -= 250;
    if (ik.prosp >= 90) price -= 30;
    if (ik.control >= 90) price -= 200;
  }
  if (s.back_doc === 3) price *= 0.75;
  return Math.max(200, Math.round(price));
}

/** Ointment price per 20-dose batch (as in the shop, GenBuy). */
export function ointmentPrice(): number {
  let price = 320;
  const prosp = num(s.faction?.ikaanos?.prosp);
  if (prosp <= 4) price += 100;
  if (prosp <= 14 && prosp >= 5) price += 5;
  if (prosp >= 75) price -= 3;
  if (prosp >= 90) price -= 3;
  return price;
}

/** Top up ropes, stims and ointment. Call once per day. */
export function autoBuySupplies() {
  // ropes: stock up to 50 at $20 each
  if (s.ropeget === 1 && num(s.ownrope) < 50) {
    const fee = away() ? 5 : 0;
    const buy = Math.min(50 - num(s.ownrope), Math.floor((num(s.cash) - fee) / 20));
    if (buy > 0) {
      s.ownrope = num(s.ownrope) + buy;
      s.cash = num(s.cash) - (buy * 20 + fee);
    }
  }

  // tendstims: stock up to 20, one stim costs a twentieth of a crate
  if (s.stimget === 1 && num(s.ownstimb) < 20 && num(s.cash) >= 5000) {
    s.tendprice = Math.max(1, Math.round(stimCratePrice() / 20));
    const fee = away() ? 30 : 0;
    const buy = Math.min(20 - num(s.ownstimb), Math.floor((num(s.cash) - fee) / s.tendprice));
    if (buy > 0) {
      s.ownstimb = num(s.ownstimb) + buy;
      s.cash = num(s.cash) - (buy * s.tendprice + fee);
    }
  }

  // ointment: stock up to 100 doses, bought in batches of 20
  if (s.ointmentget === 1 && num(s.ownointment) < 100 && num(s.cash) >= 3000) {
    const price = ointmentPrice();
    const fee = away() ? 15 : 0;
    const batches = Math.min(Math.floor((100 - num(s.ownointment)) / 20), Math.floor((num(s.cash) - fee) / price));
    if (batches > 0) {
      s.ownointment = num(s.ownointment) + batches * 20;
      s.cash = num(s.cash) - (batches * price + fee);
    }
  }
}
