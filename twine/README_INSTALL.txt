SPY NETWORK + SPYMASTER  -  add-on for Masters of Raana / Slavemasters of Haalu (SugarCube, version 0.8.5.x)
=====================================================================================================

WHAT YOU GET
  * The SPY NETWORK: appoint a Spy Chief, put spies on taverns, the Docks, the Market, the Academy, the Palace and the
    factions, and read the reports they send (rumours, tips, warnings, operations, leverage). Includes the story of the
    Spyder, a rival spy chief.
  * The SPYMASTER skill class (3 tiers: Informant / Agent / Spymaster) in Character Creation > Skill Classes (page 2).
    Its Expert trait gives +10% intel, 25% lower exposure and a bonus to your Spy Chief's rating.
  * Optional flavour pictures for reports (see PICTURES).

REQUIREMENTS
  * Your game's start_game.html (0.8.5.x), or the House Wars output start_game_mod.html.
  * Python 3.8 or newer (https://www.python.org/downloads/ ; on Windows tick "Add Python to PATH"). Nothing else to install.

INSTALL
  1. Close the game. Copy Spy_Network_installer.py into your game folder, next to start_game.html
     (or start_game_mod.html if you use House Wars).
  2. Open a terminal / command prompt in that folder and run:
         python Spy_Network_installer.py
     (macOS / Linux:  python3 Spy_Network_installer.py)
     Optional first:  python Spy_Network_installer.py --check     (checks without writing anything)
  3. Look for "INSTALLATION COMPLETE". Open the NEW file it made in your browser:
         start_game_spy.html       (made from start_game.html)
         start_game_mod_spy.html   (made from start_game_mod.html)
     Your original file is never changed. To go back, just play the original file.

  If you use House Wars, run the House Wars installer first, then run this installer on start_game_mod.html.
  Always start from a clean file: never run it on a *_spy.html file again.

PLAYING
  * Spy Chief: open a household member > Titles menu > "spy chief" (needs good Intelligence, Charisma, Discipline,
    Willpower etc.; the info icon next to the title lists the requirements).
  * Spy Network: Household Overview > use the arrows beside the banner to go to page 2 > "spy network".
    Put spies on targets with the [+] and [-] buttons. Wages are paid daily for spies that are working.
  * Reports arrive every day: see the Home news box, the daily report, the spy network screen and the Journal
    ("SPY: ..." entries for things you can act on).
  * Spymaster: New game > Skill Classes > arrows at the top > page 2.

HOUSE WARS AND THE FIGHTS
  The Spyder hunt and the "intercept a cargo" operations are real fights and use the travel-ambush combat of House Wars.
  Without House Wars those two features are not offered; everything else works.

PICTURES (optional)
  The installer creates Pics/Spy/<place>/ folders (tavern_own, docks, market, ...). Put pictures there named 1.jpg,
  2.jpg, 3.jpg ... (no gaps, lower-case .jpg, 664 x 520 recommended) and then run:
         python Spy_Network_installer.py --art-only start_game_spy.html
  See Pics/Spy/README.txt for the list of places. Reports without a picture simply show none.

SAVES
  Saves made with the add-on contain extra spy data. Loading them in the original game is harmless (the data is ignored),
  except that the Spy Chief title (title 14) may not display properly there.
  Browser saves are per browser/file location: if you open the new file from another folder, export your saves first.

IF THE INSTALLER STOPS WITH "could not find the place for ..."
  Your game file is a different version than the one this was built for. Nothing is written in that case.
  Tell whoever made this package which line it reported.
