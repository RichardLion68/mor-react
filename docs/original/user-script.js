Config.history.controls = false;

Config.saves.slots = 13

Config.history.maxStates = 1;


$(document).on("mousedown", ".worldmap", function (e) {
    const $map = $(this);

    $map.data("dragging", true);
    $map.data("startX", e.pageX);
    $map.data("startY", e.pageY);
    $map.data("scrollLeft", $map.scrollLeft());
    $map.data("scrollTop", $map.scrollTop());

    e.preventDefault();
});

$(document).on("mousemove", function (e) {
    $(".worldmap").each(function () {
        const $map = $(this);

        if (!$map.data("dragging")) return;

        const dx = e.pageX - $map.data("startX");
        const dy = e.pageY - $map.data("startY");

        $map.scrollLeft($map.data("scrollLeft") - dx);
        $map.scrollTop($map.data("scrollTop") - dy);
    });
});

$(document).on("mouseup", function () {
    $(".worldmap").data("dragging", false);
});



Macro.add('video', {
    handler: function () {
        if (this.args.length < 1) {
            return this.error("The video macro requires a path argument.");
        }

        const videoPath = this.args[0];
        const videoWidth = this.args.length > 1 ? this.args[1] : '100%';
        let videoType;

        // Determine the video type based on the file extension
        if (videoPath.endsWith('.mp4')) {
            videoType = 'video/mp4';
        } else if (videoPath.endsWith('.webm')) {
            videoType = 'video/webm';
        } else if (videoPath.endsWith('.mov')) {
            videoType = 'video/mp4';
        } else if (videoPath.endsWith('.ogg')) {
            videoType = 'video/ogg';
        } else if (videoPath.endsWith('.avi')) {
            videoType = 'video/x-msvideo';
        } else {
            return this.error("Unsupported video format.");
        }

        const videoHTML = `<video width="${videoWidth}" autoplay loop muted>
                              <source src="${videoPath}" type="${videoType}">
                              Your browser does not support the video tag.
                           </video>`;

        new Wikifier(this.output, videoHTML);
    }
});


$('#ui-bar').remove();
$(document.head).find('#style-ui-bar').remove();



$(document).on(':passagestart', function (ev) {
	if (!ev.passage.tags.includes('menu')) {
		State.variables.return = ev.passage.title;
	}
});

/* RAANA EXPANDED OPTIONS V16.77 */
(function () {
    'use strict';
    var KEYS = ['manhunter','garrison','children','katana','urban','ambush','wars','mines'];
    var REVERSIBLE = {ambush:true, wars:true, mines:true};
    function own(obj,key) { return Object.prototype.hasOwnProperty.call(obj,key); }
    setup.raanaExpandedEnsureV1677 = function () {
        var V = State.variables;
        if (!V.raanaExpandedModulesV1677 || typeof V.raanaExpandedModulesV1677 !== 'object') {
            /* Earlier saved games had no switches. Preserve their old, enabled
               content rather than retroactively removing buildings/characters. */
            V.raanaExpandedModulesV1677 = {};
            KEYS.forEach(function (key) { V.raanaExpandedModulesV1677[key] = true; });
            V.raanaExpandedLegacyV1677 = true;
        }
        var M = V.raanaExpandedModulesV1677;
        KEYS.forEach(function(key) {
            if (!own(M,key)) M[key] = V.raanaExpandedLegacyV1677 === true;
        });
        return M;
    };
    setup.raanaExpandedEnabledV1677 = function (key) {
        var M = setup.raanaExpandedEnsureV1677();
        return own(M,key) ? M[key] === true : true;
    };
    setup.raanaExpandedSetV1677 = function (key, enabled) {
        if (KEYS.indexOf(key) < 0) return false;
        var M = setup.raanaExpandedEnsureV1677();
        if (enabled === false && !REVERSIBLE[key] && M[key] === true) return false;
        if (key === 'children') setup.raanaModuleEnsureV16146();
        M[key] = enabled === true;
        return true;
    };
})();

/* RAANA MOD TRAVEL AMBUSH NAV V10 */
(function () {
    'use strict';

    const raanaWildWopos = new Set([10, 50, 55, 58, 59, 60, 65, 70, 75, 100, 105, 110, 111, 112, 115, 120, 130, 135, 140]);
    const raanaFixedMapWopos = {
        'Barrow': 100,
        'Corazon': 111,
        'Darkmere': 110,
        'Docks': 50,
        'Kasey': 75,
        'Marston': 65,
        'Pond': 105,
        'Stokke': 70,
        'Watery': 60,
        'West': 10
    };
    const raanaDynamicMapPassages = new Set(['Maps', 'Swamps']);

    /* These are the real outdoor/world map passages in vanilla.  Buildings,
       shops, quest rooms and other POIs are intentionally excluded. */
    const raanaRealMapPassages = new Set([
        'Whitehaven', 'Hamilton', 'West', 'Docks', 'Red', 'Crows', 'Watery',
        'Marston', 'Stokke', 'Kasey', 'Barrow', 'Pond', 'Crystal', 'Darkmere',
        'Maps', 'Ikaanos', 'Heights', 'Corazon', 'Swamps', 'Carozza', 'Raikan',
        'Palace', 'Procoms', 'Reds', 'MSmap', 'Palin', 'Raven', 'Arvannis', 'Myr'
    ]);

    const raanaPreviousNavigationOverride = Config.navigation.override;

    function raanaNumber(value, fallback) {
        const num = Number(value);
        return Number.isFinite(num) ? num : fallback;
    }

    function raanaTargetWopos(title) {
        if (Object.prototype.hasOwnProperty.call(raanaFixedMapWopos, title)) {
            return raanaFixedMapWopos[title];
        }
        if (raanaDynamicMapPassages.has(title)) {
            const pos = Number(State.variables.wopos);
            return Number.isFinite(pos) ? pos : null;
        }
        return null;
    }

    function raanaClearRoute() {
        const V = State.variables;
        delete V.raanaAmbushDestination;
        delete V.raanaAmbushDestinationWopos;
        delete V.raanaAmbushOrigin;
        delete V.raanaAmbushOriginWopos;
        delete V.raanaAmbushTier;
        delete V.raanaAmbushActive;
        delete V.raanaAmbushBypass;
        delete V.raanaAmbushStealthSuccess;
        delete V.raanaAmbushVictoryProcessed;
        delete V.raanaAmbushStealthGain;
    }

    function raanaResetDailyPenaltyIfNeeded(V) {
        const currentDay = Math.floor(Math.max(0, raanaNumber(V.days, 0)));
        const savedDay = Number(V.raanaAmbushPenaltyDay);

        if (!Number.isFinite(savedDay) || savedDay !== currentDay) {
            V.raanaAmbushPenaltyDay = currentDay;
            V.raanaAmbushDailyPenalty = 0;
        }

        let penalty = Math.floor(Math.max(0, raanaNumber(V.raanaAmbushDailyPenalty, 0)));
        V.raanaAmbushDailyPenalty = penalty;
        return penalty;
    }

    Config.navigation.override = function (title) {
        let targetTitle = title;

        if (typeof raanaPreviousNavigationOverride === 'function') {
            const previous = raanaPreviousNavigationOverride(targetTitle);
            if (previous) {
                targetTitle = previous;
            }
        }

        const V = State.variables;

        /* One-shot return after victory/defeat or a successful stealth withdrawal. */
        if (V.raanaAmbushBypass === true) {
            raanaClearRoute();
            return targetTitle;
        }

        if (!setup.raanaExpandedEnabledV1677('ambush') && V.raanaAmbushActive !== true) {
            return targetTitle;
        }

        /* Never recurse while our combat is active. */
        if (V.raanaAmbushActive === true || targetTitle === 'CombatRoom') {
            return targetTitle;
        }

        const targetWopos = raanaTargetWopos(targetTitle);
        if (targetWopos === null || !raanaWildWopos.has(targetWopos)) {
            return targetTitle;
        }

        /* V10: an ambush may only occur after a REAL map has already been
           rendered.  POIs/buildings never overwrite this tracker.  Therefore
           returning from Dockgrave, a shop, a mine, etc. to its parent map is
           not treated as travel. */
        const fromWopos = Number(V.raanaTravelLastWopos);
        if (!Number.isFinite(fromWopos)) {
            return targetTitle;
        }
        if (fromWopos === targetWopos) {
            return targetTitle;
        }

        /* Frequency: cash + global Ikaanos Control - victories already scored today. */
        const cash = Math.max(0, raanaNumber(V.cash, 0));
        const control = V.faction && V.faction.ikaanos
            ? raanaNumber(V.faction.ikaanos.control, 50)
            : 50;

        const cashSteps = Math.floor(cash / 100000);
        const cashModifier = cashSteps * 5;

        let controlModifier = 0;
        if (control < 40) {
            controlModifier = 40 - control;
        }
        else if (control > 60) {
            controlModifier = 60 - control;
        }

        const dailyPenalty = raanaResetDailyPenaltyIfNeeded(V);
        let chance = cashModifier + controlModifier - dailyPenalty;
        chance = Math.max(0, Math.min(95, chance));

        const roll = Math.floor(Math.random() * 100) + 1;
        V.raanaAmbushLastChance = chance;
        V.raanaAmbushLastRoll = roll;
        V.raanaAmbushLastDailyPenalty = dailyPenalty;

        if (roll > chance) {
            return targetTitle;
        }

        /* Difficulty: MC Power base + Bandit Power modifier. */
        const mcPower = Math.max(0, raanaNumber(V.mcpower, 0));
        const mcSteps = Math.max(0, Math.min(12, Math.floor(mcPower / 25)));
        const mcScore = Math.round(mcSteps * 100 / 12);

        const banditPower = V.faction && V.faction.bandit
            ? raanaNumber(V.faction.bandit.power, 2000)
            : 2000;
        const banditMod = Math.trunc((banditPower - 2000) / 50) * 5;

        let score = mcScore + banditMod;
        score = Math.max(0, Math.min(100, score));

        let tier = 1;
        if (score >= 81) tier = 5;
        else if (score >= 61) tier = 4;
        else if (score >= 41) tier = 3;
        else if (score >= 21) tier = 2;

        /* Vanilla-style Stealth check: the encounter still exists, but a
           successful check reverses initiative and allows withdrawal. */
        const stealth = Math.max(0, Math.min(100, Math.floor(raanaNumber(V.masterstealth, 0))));
        const stealthRoll = Math.floor(Math.random() * 100) + 1;
        const stealthSuccess = stealthRoll < stealth;

        let originTitle = (typeof V.return === 'string' && V.return.length > 0)
            ? V.return
            : State.passage;
        if (originTitle === targetTitle && typeof State.passage === 'string') {
            originTitle = State.passage;
        }

        V.raanaAmbushLastMcScore = mcScore;
        V.raanaAmbushLastBanditMod = banditMod;
        V.raanaAmbushLastScore = score;
        V.raanaAmbushLastStealth = stealth;
        V.raanaAmbushLastStealthRoll = stealthRoll;
        V.raanaAmbushTier = tier;
        V.raanaAmbushDestination = targetTitle;
        V.raanaAmbushDestinationWopos = targetWopos;
        V.raanaAmbushOrigin = originTitle;
        V.raanaAmbushOriginWopos = fromWopos;
        V.raanaAmbushStealthSuccess = stealthSuccess;
        V.raanaAmbushActive = true;
        delete V.raanaAmbushVictoryProcessed;
        delete V.raanaAmbushStealthGain;

        /* V13.44: Stealth growth belongs to detecting the ambush, not winning it. */
        if (stealthSuccess && raanaNumber(V.masterstealth, 0) < 100) {
            const stealthGrowRoll = Math.floor(Math.random() * 100) + 1;
            V.raanaAmbushStealthGrowRoll = stealthGrowRoll;
            if (stealthGrowRoll <= 2) {
                V.masterstealth = Math.min(100, Math.floor(raanaNumber(V.masterstealth, 0)) + 1);
                V.raanaAmbushStealthGain = true;
            }
        }

        V.combat = 43;

        if (stealthSuccess) {
            delete V.amb;
        } else {
            V.amb = true;
        }

        return 'CombatRoom';
    };

    /* V10: track only real outdoor/world maps.  Entering a building or POI
       leaves the previous map untouched, so exiting it cannot create an
       artificial map transition or a Withdraw soft-lock. */
    $(document).on(':passageend.raanaTravelAmbush', function () {
        const V = State.variables;
        if (V.raanaAmbushActive === true) {
            return;
        }
        const title = State.passage;
        if (!raanaRealMapPassages.has(title)) {
            return;
        }
        const pos = Number(V.wopos);
        if (Number.isFinite(pos)) {
            V.raanaTravelLastWopos = pos;
            V.raanaTravelLastMapPassage = title;
        }
    });
})();


Config.passages.descriptions = true;


predisplay['truncateExpired'] = function () {
    State.expired.length = 0;
};


/* Health Bar code - Start */
window.Health = function (masterhealth, mastermaxhealth, BarID, Horizontal, Container) {
	if (Container == undefined) {
		Container = document;
	}
	var HP = parseInt((masterhealth / mastermaxhealth) * 100).clamp(0, 100);
	var BarElement = $(Container).find("#" + BarID);
	if (Horizontal) {
		BarElement.css({ width: HP + "%" });
	} else {
		BarElement.css({ height: HP + "%" });
	}
	BarElement.attr("title", masterhealth + "/" + mastermaxhealth + " Health");
	$(Container).find("#" + BarID + "bkg").attr("title", masterhealth + "/" + mastermaxhealth + " HP");
};
/* Health Bar code - End */






/* Stamina Bar code - Start */
window.Stamina = function (stampoints, maxstam, BarID, Horizontal, Container) {
	if (Container == undefined) {
		Container = document;
	}
	var Stamina = parseInt((stampoints / maxstam) * 100).clamp(0, 100);
	var BarElement = $(Container).find("#" + BarID);
	if (Horizontal) {
		BarElement.css({ width: Stamina + "%" });
	} else {
		BarElement.css({ height: Stamina + "%" });
	}
	BarElement.attr("title", stampoints + "/" + maxstam + " Stamina Points");
	$(Container).find("#" + BarID + "bkg").attr("title", stampoints + "/" + maxstam + " Stamina");
};
/* Stamina Bar code - End */




/* Health Bar code NPCs - Start */
window.Healthnpc = function (npcch, npcchmax, BarID, Horizontal, Container) {
	if (Container == undefined) {
		Container = document;
	}
	var HP = parseInt((npcch / npcchmax) * 100).clamp(0, 100);
	var BarElement = $(Container).find("#" + BarID);
	if (Horizontal) {
		BarElement.css({ width: HP + "%" });
	} else {
		BarElement.css({ height: HP + "%" });
	}
	BarElement.attr("title", npcch + "/" + npcchmax + " Health");
	$(Container).find("#" + BarID + "bkg").attr("title", npcch + "/" + npcchmax + " HP");
};
/* Health Bar code NPC - End */




Macro.add('fadein', {
       tags : null,
    handler : function () {

        var $wrapper = $(document.createElement('span'));
        var content  = this.payload[0].contents, time, delay;

        if (this.args.length === 0) {
            return this.error('no arguments given');
        }
        
        time  = Util.fromCssTime(this.args[0]);
        delay = (this.args.length > 1) ?  Util.fromCssTime(this.args[1]) : 0;

        $wrapper
            .wiki(content)
            .addClass('macro-' + this.name)
            .appendTo(this.output)
            .hide()
            .delay(delay)
            .fadeIn(time);

    }
});






(function () {
	function hasIntlNumberFormat() {
		try {
			return typeof window.Intl.NumberFormat === 'function';
		}
		catch (ex) { /* no-op */ }

		return false;
	}

	if (hasIntlNumberFormat()) {
		setup.formatNumber = function (number) {
			if (typeof number !== 'number') {
				return number;
			}

			return new Intl.NumberFormat().format(number);
		};
	}
	else {
		setup.formatNumber = function (number) {
			return number;
		};
	}
})();






/* hovertip v2.0 - Start */
window.UpdateHoverTipTxt = function (container) {
	if (Engine.isIdle()) {
		clearInterval(HTTIntervalID);
		if (container === undefined) {
			container = $(document);
		} else {
			container = $(container);
		}
		var i, id, top, left, parent, elementList, element, hoverPos, boxPos, zindex;
		elementList = container.find('span[id^="hoverTipTxt"]');
		for (i = 0; i < elementList.length; i++) {
			element = $(elementList[i]);
			id = elementList[i].id.substring(11);
			/* Find parent hoverTip item on the page. */
			parent = $(container).find("#hoverTip" + (id));
			/* Position bottom of hoverTipTxt just above the parent. */
			top = Math.round(-element.outerHeight() - 6);
			/* Center hoverTipTxt horizontally over parent. */
			left = Math.round((parent.outerWidth() - element.outerWidth()) / 2);
			/* See if the hoverTip is contained by something with a higher z-index. */
			zindex = element.css("z-index");
			if (zindex === "auto") {
				zindex = 0;
			} else {
				zindex = parseInt(zindex, 10);
			}
			while (parent.parent()[0] !== document) {
				if ((parent.parent().css("z-index") !== "auto") && (parseInt(parent.parent().css("z-index"), 10) > zindex)) {
					/* Get container rect. */
					boxPos = parent[0].getBoundingClientRect();
					break;
				}
				parent = parent.parent();
			}
			/* Update position. */
			element.css({ top: top, left: left });
			hoverPos = element[0].getBoundingClientRect();
			/* Make sure the text isn't outside the bottom of the screen. */
			if (hoverPos.top > window.innerHeight - hoverPos.height - 10) {
				top -= hoverPos.top - (window.innerHeight - hoverPos.height - 10);
			}
			/* Make sure the text isn't outside the top of the screen. */
			if (hoverPos.top < 4) {
				top -= hoverPos.top - 4;
			}
			/* Make sure the text isn't outside the right of the screen. */
			if (hoverPos.left > window.innerWidth - hoverPos.width - 26) {
				left -= hoverPos.left - (window.innerWidth - hoverPos.width - 26);
			}
			/* Make sure the text isn't outside the left of the screen. */
			if (hoverPos.left < 4) {
				left -= hoverPos.left - 4;
			}
			/* Update position. */
			element.css({ top: Math.round(top), left: Math.round(left) });
			hoverPos = element[0].getBoundingClientRect();
			if (boxPos) {  /* Fit within dialog boxes and the like. */
				/* Make sure the text isn't outside the bottom of the box. */
				if (hoverPos.top > boxPos.bottom - hoverPos.height - 10) {
					top -= hoverPos.top - (boxPos.bottom - hoverPos.height - 10);
				}
				/* Make sure the text isn't outside the top of the box. */
				if (hoverPos.top < boxPos.top + 4) {
					top -= hoverPos.top - (boxPos.top + 4);
				}
				/* Make sure the text isn't outside the right of the box. */
				if (hoverPos.left > boxPos.right - hoverPos.width - 26) {
					left -= hoverPos.left - (boxPos.right - hoverPos.width - 26);
				}
				/* Make sure the text isn't outside the left of the box. */
				if (hoverPos.left < boxPos.left + 4) {
					left -= hoverPos.left - boxPos.left - 4;
				}
				/* Update position. */
				element.css({ top: Math.round(top), left: Math.round(left) });
			}
		}
	} else {
		clearInterval(HTTIntervalID);
		HTTIntervalID = setInterval(UpdateHoverTipTxt, 300);
	}
};
/*  Waits for passage to be fully rendered before doing anything.  */
var HTTIntervalID = 0;
$(document).on(":passageend", function (ev) {
	UpdateHoverTipTxt();
});
$(window).on("resize scroll", function (ev) {
	clearInterval(HTTIntervalID);
	HTTIntervalID = setInterval(UpdateHoverTipTxt, 300);
});
$("#ui-bar-toggle").on("click", function (ev) {
	clearInterval(HTTIntervalID);
	HTTIntervalID = setInterval(UpdateHoverTipTxt, 300);
});
/* <<hovertip>> macro */
Macro.add("hovertip", {
	tags	 : null,
	handler  : function () {
		if (this.args.length > 0) {
			var mw = "";
			if ((this.args.length > 1) && (!isNaN(parseInt(this.args[1], 10)))) {
				mw = ' style="max-width: ' + parseInt(this.args[1], 10) + 'px;"';
			}
			if (State.temporary.HoverTipCount == undefined) {
				State.temporary.HoverTipCount = 1;
			} else {
				State.temporary.HoverTipCount++;
			}
			while ($("#hoverTip" + State.temporary.HoverTipCount).length) {
				/* Found an existing hoverTip. */
				State.temporary.HoverTipCount++;
			}
			var output = '<span id="hoverTip' + State.temporary.HoverTipCount +
					'" class="hoverTipTxt hoverTip" tabindex="0" ' +
					'onmouseenter="UpdateHoverTipTxt();">' +
					this.payload[0].contents + '<span id="hoverTipTxt' +
					State.temporary.HoverTipCount + '" class="hoverBox hoverTail"' +
					mw + '>' + this.args[0] + '</span></span>';
			$(this.output).wiki(output);
		} else {
			$(this.output).wiki(this.payload[0].contents);
		}
	}
});
/* hovertip v2.0 - End */




Macro.add('dialog', {
       tags : ['onopen', 'onclose'],
    handler : function () {
        
        // handle args (if any)
        var errors = [];
        var content = '', onOpen = null, onClose = null;
        var title = (this.args.length > 0) ? this.args[0] : '';
        var classes = (this.args.length > 1) ? this.args.slice(1).flatten() : [];

        this.payload.forEach( function (pl, idx) {
            if (idx === 0) {
                content = pl.contents;
            } else {
                if (pl.name === 'onopen') {
                    onOpen = onOpen ? onOpen + pl.contents : pl.contents;
                } else {
                    onClose = onClose ? onClose + pl.contents : pl.contents;
                }
            }
        });
        
        // add the macro- class
        classes.push('macro-' + this.name);
        
        // dialog box
        Dialog.setup(title, classes.join(' '));
        Dialog.wiki(content);

        // should these be shadowWrapper-aware?
        if (onOpen && typeof onOpen === 'string' && onOpen.trim()) {
            $(document).one(':dialogopened', function () {
                $.wiki(onOpen);
            });
        }

        if (onClose && typeof onClose === 'string' && onClose.trim()) {
            $(document).one(':dialogclosed', function () {
                $.wiki(onClose);
            });
        }

        Dialog.open();
        
    }

});

// <<popup>> macro
Macro.add('popup', {
    handler : function () {
        
        // errors
        if (this.args.length < 1) {
            return this.error('need at least one argument; the passage to display');
        }
        if (!Story.has(this.args[0])) {
            return this.error('the passage ' + this.args[0] + 'does not exist');
        }
        
        // passage name and title
        var psg   = this.args[0];
        var title = (this.args.length > 1) ? this.args[1] : '';
        var classes = (this.args.length > 2) ? this.args.slice(2).flatten() : [];
        
        // add the macro- class
        classes.push('macro-' + this.name);
        
        // dialog box
        Dialog.setup(title, classes.join(' '));
        Dialog.wiki(Story.get(psg).processText());
        Dialog.open();
        
    }

});

// <<dialogclose>> macro
Macro.add('dialogclose', { 
    skipArgs : true, 
    handler : function () {
        Dialog.close()
    } 
});




// <<first>> macro
Macro.add('first', {
    skipArgs : true,
        tags : ['then', 'finally'],
     handler : function () {

        var $wrapper = $(document.createElement('span')),
            last     = this.payload[this.payload.length - 1],
            visits   = visited() - 1, 
            content;
            
            if (visits < this.payload.length) {
                content = this.payload[visits].contents;
            } else {
                content = (last.name === 'finally') ? last.contents : '';
            }

        $wrapper
            .wiki(content)
            .addClass('macro-' + this.name)
            .appendTo(this.output);
    }

});







/* HOT KEYS BELOW */

// event macro set, by chapel; for sugarcube 2
// version 2.0.0

(function () {
    setup.eventMacroNamespace = 'macro-event';

    // the <<trigger>> macro
    Macro.add('trigger', {
        handler : function () {
            
            // declare vars
            var evt, $el;
            
            // check for errors
            if (this.args.length > 2 || this.args.length === 0) {
                return this.error('incorrect number of arguments');
            }
            if (typeof this.args[0] != 'string') {
                return this.error('first argument should be a string and a valid event type');
            }
            
            // some setup
            evt = this.args[0];
            $el = (this.args.length === 1 ||
                (this.args[1] && typeof this.args[1] === 'string' &&
                this.args[1].toLowerCase().trim() === 'document')) ?
                $(document) : $(this.args[1]);
            
            // fire the event
            $el.trigger(evt);
            
        }
    });

    // the <<event>> macro: <<event type [selector] [once]>>
    Macro.add(['event', 'on', 'one'], {
           tags : ['which'],
        handler : function () {
            
            var payload = this.payload;
            var method = 'on';
            var evt, sel = '', code = '', i;
            
            if (this.args.length > 3 || this.args.length === 0) {
                return this.error('incorrect number of arguments');
            }
            if (typeof this.args[0] != 'string') {
                return this.error('first argument should be a string and a valid event type');
            }
            if (this.args.length === 2 && typeof this.args[1] == 'string' && this.args[1] !== 'once') {
                sel = this.args[1];
            }
            
            if (this.args.includes('once') || this.name === 'one') {
                method = 'one';
            }

            evt = this.args[0];
            
            $(document)[method](evt + '.' + setup.eventMacroNamespace, sel, this.createShadowWrapper(function (e) {
                code = payload[0].contents;
                if (payload.length > 1) {
                    for (i = 1; i < payload.length; i++) {
                        if (payload[i].args.includes(e.which)) {
                            code = code + payload[i].contents;
                        }
                    }
                }
                new Wikifier(null, code);
            }));
            
        }
    });

    Macro.add('off', {
        handler : function () {
            
            // declare vars
            var evt, $el;
            
            // check for errors
            if (this.args.length > 2 || this.args.length === 0) {
                return this.error('incorrect number of arguments');
            }
            if (typeof this.args[0] != 'string') {
                return this.error('first argument should be a string and a valid event type or namespace');
            }
            
            // some setup
            evt = this.args[0];
            $el = (this.args.length === 1 ||
                (this.args[1] && typeof this.args[1] === 'string' &&
                this.args[1].toLowerCase().trim() === 'document')) ?
                $(document) : $(this.args[1]);
            
            // fire the event
            $el.off(evt);
            
        }
    });

}());








/* METER BELOW */

(function () {
    'use strict';
    // meters.js, by Chapel; for SugarCube 2
    // v1.0.1

    var options = {
        tryGlobal : true, // attempt to send `Meter` to the global scope?
        allowClobbering : false, // allow a new meter to replace a previously defined meter with the same name instead of throwing
        IAmAGrownUp : false // make sure you have enough rope to hang yourself
    };


    var defaultSettings = {
        full : '#2ECC40', // color when the bar is full
        empty : '#FF4136', // color when the bar is empty
        back : '#DDDDDD', // color of the backing
        height : '12px', // height of the bar
        width : '180px', // width of the bar
        animate : 400, // ms
        easing : 'swing', // animation easing
        text : '#111111', // label text color
        label : '', // label text
        align : 'center' // label alignment
    };

    var _validAlignments = ['center', 'left', 'right'];
    var _validEasing = ['swing', 'linear'];

    function _handleString (str, def) {
        if (str && typeof str === 'string') {
            str = str.toLowerCase().trim();
            if (str) {
                return str;
            }
        }
        return def || '';
    }

    function _colorEasing (t) {
        // from: https://gist.github.com/gre/1650294
        return (t < 0.5) ? 2 * t * t : -1 + (4 - 2 * t) *t;
    }

    function Meter (opts, value) {
        if (!(this instanceof Meter)) {
            return new Meter(opts, value);
        }

        var defs = clone(defaultSettings);

        this.settings = Object.assign(defs, opts);

        // default malformed settings

        this.settings.align = _handleString(this.settings.align);
        this.settings.easing = _handleString(this.settings.easing);

        if (!_validAlignments.includes(this.settings.align)) {
            this.settings.align = 'center';
        }

        if (!_validEasing.includes(this.settings.easing)) {
            this.settings.easing = 'swing';
        }

        // set the value, or default to 1

        value = Number(value);
        if (Number.isNaN(value)) {
            value = 1;
        }
        value = Math.clamp(value, 0, 1);
        this.value = value;

        // the backing of the meter, and the container
        var $wrapper = $(document.createElement('div'))
            .addClass('chapel-meter')
            .attr({
                'data-val' : value,
                'data-label' : this.settings.label
            })
            .css({
                'position' : 'relative',
                            'border-radius' : '5px',

                'background-color' : this.settings.back,
                'height' : this.settings.height,
                'width' : this.settings.width,
                'overflow' : 'hidden'
            });

        // the meter's label
        var $label = $(document.createElement('div'))
            .addClass('meter-label')
            .css({
                'top' : 0,
                'right' : 0,
                'font-size' : this.settings.height,
                'font-weight' : 'bold',
                'line-height' : '100%',
                'width' : '100%',
                'height' : '100%',
              'border-radius' : '5px',
                'vertical-align' : 'middle',
                'text-align' : this.settings.align,
                'color' : this.settings.text,
                'z-index' : 1,
                'position' : 'relative',
                'bottom' : '100%',
            })
            .wiki(this.settings.label)
            .appendTo($wrapper);

        // this is just here to give the bar a smooth transitioning coloration
        var $barTop = $(document.createElement('div'))
            .addClass('meter-top')
            .css({
                'background-color' : this.settings.full,
                'opacity' : _colorEasing(this.value),
                'width' : '100%',
                            'border-radius' : '5px',

                'height' : '100%',
                'z-index' : 0
            });

        // this actually holds the value and the 'real' bar color
        var $barBottom = $(document.createElement('div'))
            .addClass('meter-bottom')
            .css({
                'position' : 'absolute',
                'top' : 0,
                'left' : 0,
                            'border-radius' : '5px',

                'background-color' : this.settings.empty,
                'opacity' : 1,
                'width' : (this.value * 100) + '%',
                'height' : '100%',
                'z-index' : 0
            })
            .append($barTop)
            .appendTo($wrapper);

        this.$element = $wrapper;
        this.$bars = { // undocumented
            top : $barTop,
            bottom : $barBottom
        };
        this.$label = $label; // undocumented

        // mostly a reminder
        $label.css('font-size', (parseInt($wrapper.css('height'), 10) < parseInt($('.passage').css('font-size'), 10)) ? 
            $wrapper.css('height') : $('.passage').css('font-size'));
        $label.css('line-height', $wrapper.css('height'));
    }

    Object.assign(Meter, {
        _list : new Map(), // undocumented; meter data dump
        is : function (thing) { // see if passed "thing" is a meter instance
            return thing instanceof Meter;
        },
        has : function (name) { // does the named meter exist?
            return Meter._list.has(name) && Meter.is(Meter._list.get(name));
        },
        get : function (name) { // return the meter instance
            if (Meter.has(name)) {
                return Meter._list.get(name);
            }
            return null;
        },
        del : function (name) { // delete the meter with the indicated name
            if (Meter.has(name)) {
                Meter._list.delete(name);
            }
        },
        add : function (name, opts, value) { // add a new meter; the constructor should not be used
            if (Meter.has(name) && !options.allowClobbering) {
                console.error('Meter "' + name + '" already exists.');
                return;
            }
            Object.assign(opts, { id : name });
            var meter = new Meter(opts, value);
            Meter._list.set(name, meter);
            return meter;
        },
        _emit : function (inst, name) { // undocumented; emit an event on the given meter
            if (!Meter.is(inst)) {
                return;
            }
            inst.$element.trigger({
                type : ':' + name,
                meter : inst
            });
        }
    });

    Object.assign(Meter.prototype, {
        constructor : Meter,
        _label : function (wait) { // undocumented; reprocess the meter label and set the sizes
            // THE LABEL IS AN ACTUAL NIGHTMARE
            var self = this;
            function process () {
                self.$label.empty().wiki(self.settings.label);
                self.$label.css('font-size', (parseInt(self.$element.css('height'), 10) < parseInt(self.$element.parent().css('font-size'), 10)) ? 
                    self.$element.css('height') : self.$element.parent().css('font-size'));
                self.$label.css('line-height', self.$element.css('height'));
            }
            if (wait) {
                setTimeout(process, Engine.minDomActionDelay);
            } else {
                process();
            }
            return this;
        },
        _width : function () { // undocumented; change the meter width
            var self = this;
            this.$bars.bottom.animate({
                'width' : (this.value * 100) + '%'
            }, this.settings.animate, this.settings.easing, function () {
                Meter._emit(self, 'meter-animation-complete');
            });
            return this;
        },
        _color : function () { // undocumented; blend the full and empty meter colors
            this.$bars.top.animate({
                'opacity' : _colorEasing(this.value)
            }, this.settings.animate, this.settings.easing);
            return this;
        },
        animate : function () { // animate bar changes
            Meter._emit(this, 'meter-animation-start');
            return this._color()._width()._label();
        },
        val : function (n) { // set and get bar value
            if (n !== undefined) {
                n = Number(n);
                if (Number.isNaN(n)) {
                    n = 1;
                }
                n = Math.clamp(n, 0, 1);

                this.value = n;
                this.animate();
            }
            return this.value;
        },
        options : function (opts) {
            // set or get bar settings
            if (opts && typeof opts === 'object') {
                Object.assign(this.settings, opts);
            }
            return this.settings;
        },
        unwrap : function () {
            // return unwrapped container element
            return this.$element[0];
        },
        place : function ($target, options) { // put the bar in a known element, with a wrapper
            var $wrapper = $(document.createElement('span'));
            if (!($target instanceof jQuery)) {
                $target = $($target);
            }
            if (!$target[0]) {
                console.warn('meter#place() -> no valid target');
            }
            if (options && typeof options === 'object') {
                // options can contain classes or attributes for the wrapper
                if (options.classes && (Array.isArray(options.classes) || typeof options.classes === 'string')) {
                    $wrapper.addClass(options.classes);
                }
                if (options.attr && typeof options.attr === 'object') {
                    $wrapper.attr(options.attr);
                }
            }
            $target.append($wrapper.append(this.$element));
            // make sure to process the label
            this._label(true);
            return this;
        },
        // event methods for meters
        on : function (eventType, cb) {
            if (typeof cb !== 'function') {
                return this;
            }
            if (!eventType || typeof eventType !== 'string' || !eventType.trim()) {
                return this;
            }
            eventType = eventType.split(' ').map( function (type) {
                type = type.split('.')[0];
                return type + '.userland';
            }).join(' ');
            this.$element.on(eventType, cb);
            return this;
        },
        one : function (eventType, cb) {
            if (typeof cb !== 'function') {
                return this;
            }
            if (!eventType || typeof eventType !== 'string' || !eventType.trim()) {
                return this;
            }
            eventType = eventType.split(' ').map( function (type) {
                type = type.split('.')[0];
                return type + '.userland';
            }).join(' ');
            this.$element.one(eventType, cb);
            return this;
        },
        off : function (eventType) {
            if (eventType && typeof eventType === 'string' && eventType.trim()) {
                eventType = eventType.split(' ').map( function (type) {
                    type = type.split('.')[0];
                    return type + '.userland';
                }).join(' ');
            } else {
                eventType = '.userland'; // remove all user events
            }
            this.$element.off(eventType);
            return this;
        },
        // ariaClick-style setup
        click : function (options, cb) {
            // let SugarCube handle the errors
            this.$element.ariaClick(options, cb);
            return this;
        },
        // for completeness and in case a meter winds up in the state
        clone : function () {
            return new Meter(this.settings, this.value);
        },
        toJSON : function () {
            return JSON.reviveWrapper('new setup.Meter(' + JSON.stringify(this.settings) + ', ' + this.value + ')');
        }
    });

    // setup-spaced API
    setup.Meter = Meter;

    if (options.tryGlobal) { // global API, if undefined
        window.Meter = window.Meter || Meter;
    }

    // <<newmeter '$variable' [optional: starting value (between 0 and 1)]>>...<</newmeter>>
    // optional child tags: <<metercolors full [empty] [backing]>>, <<metersizing height [width]>>, <<meteranimation timeOrBool [easing]>>, <<meterlabel labelText [textColor] [alignment]>>
    Macro.add('newmeter', {
        tags : ['colors', 'sizing', 'animation', 'label'],
        handler : function () {

            if (State.length > 0 && !options.IAmAGrownUp) {
                // you are not a grown up
                return this.error('The `<<newmeter>>` macro must be called in your `StoryInit` special passage. Seriously. No excuses. --Love, Chapel');
            }

            if (this.args.length < 1) {
                return this.error('The `<<newmeter>>` macro requires at least one argument: a meter name.');
            }

            var meterName = this.args[0], 
                colorsTag = null, 
                sizeTag = null, 
                animTag = null,
                labelTag = null;

            if (typeof meterName !== 'string') {
                return this.error('Invalid meter name.');
            }

            meterName = meterName.trim();

            if (Meter.has(meterName) && !options.allowClobbering) {
                return this.error('Cannot clobber the existing meter "' + meterName + '".');
            }

            if (this.payload.length) {
                // get each child tag for processing
                colorsTag = this.payload.find( function (pl) {
                    return pl.name === 'colors';
                });
                sizeTag = this.payload.find( function (pl) {
                    return pl.name === 'sizing';
                });
                animTag = this.payload.find( function (pl) {
                    return pl.name === 'animation';
                });
                labelTag = this.payload.find( function (pl) {
                    return pl.name === 'label';
                });
            }

            var opts = {};

            if (colorsTag) {
                // process the colors tag
                if (!colorsTag.args.length) {
                    return this.error('No arguments passed to the `<<colors>>` tag.');
                }

                switch (colorsTag.args.length) {
                    case 1:
                        opts.empty = colorsTag.args[0];
                        opts.full = 'transparent'; // make the meter one solid color
                        break;
                    case 2:
                        opts.full = colorsTag.args[0];
                        opts.empty = colorsTag.args[1];
                        break;
                    default:
                        opts.full = colorsTag.args[0];
                        opts.empty = colorsTag.args[1];
                        opts.back = colorsTag.args[2];
                }
            }

            if (sizeTag) {
                // process the sizin tag
                if (!sizeTag.args.length) {
                    return this.error('No arguments passed to the `<<sizing>>` tag.');
                }

                opts.width = sizeTag.args[0];

                if (sizeTag.args[1]) {
                    opts.height = sizeTag.args[1];
                }

            }

            if (animTag) {
                // process the animations tag
                if (!animTag.args.length) {
                    return this.error('No arguments passed to the `<<animation>>` tag.');
                }

                if (typeof animTag.args[0] === 'boolean' && !animTag.args[0]) {
                    opts.animate = 0; // functionally no animation--we still want the event, though, so we'll just 0 it out
                } else if (typeof animTag.args[0] === 'string') {
                    opts.animate = Util.fromCssTime(animTag.args[0]);
                } else {
                    return this.error('The argument to the `<<animation>>` tag should be `true`, `false`, or a valid CSS time value.');
                }

                if (animTag.args[1] && ['swing', 'linear'].includes(animTag.args[1])) {
                    opts.easing = animTag.args[1];
                }
            }

            if (labelTag) {
                // process the label tag
                var text = labelTag.args[0];
                if (text && typeof text === 'string') {
                    opts.label = text.trim();
                } else {
                   return this.error('The labelText argument for the `<<label>>` tag is required.');
                }

                if (labelTag.args[1] && typeof labelTag.args[1] === 'string') {
                    opts.text = labelTag.args[1];
                }
                if (labelTag.args[2] && typeof labelTag.args[2] === 'string') {
                    opts.align = labelTag.args[2];
                }
            }

            Meter.add(meterName, opts, this.args[1]);

        }
    });

    // <<showmeter '$variable' [value]>>
    Macro.add('showmeter', {
        handler : function () {

            if (this.args.length < 1) {
                return this.error('This macro requires at least one argument: the meter\'s name.');
            }

            // get the meter
            var meterName = this.args[0];

            if (typeof meterName !== 'string') {
                return this.error('Invalid meter name.');
            }

            meterName = meterName.trim();

            var meter = Meter.get(meterName);

            if (!meter || !Meter.is(meter)) {
                return this.error('The meter "' + meterName + '" does not exist.');
            }

            // set the meter, if necessary
            if (typeof this.args[1] === 'number') {
                meter.val(this.args[1]);
            }

            // render the meter
            meter.place(this.output, {
                classes : 'macro-' + this.name,
                attr : { id : 'meter-' + Util.slugify(meterName) }
            });

        }
    });

    // <<updatebar '$variable' value>>
    Macro.add('updatemeter', {
        handler : function () {

            if (this.args.length < 2) {
                return this.error('This macro requires two arguments: the meter\'s name and a value.');
            }

            // get the meter
            var meterName = this.args[0];

            if (typeof meterName !== 'string') {
                return this.error('Invalid meter name.');
            }

            meterName = meterName.trim();

            var meter = Meter.get(meterName);

            if (!meter || !Meter.is(meter)) {
                return this.error('The meter "' + meterName + '" does not exist.');
            }

            // set it
            meter.val(this.args[1]); // if it's on the page, should update and animate auto-magically.

        }
    });

}());

/* END OF METER */




/* RAANA EXPANSION CHILD WEAPON SPECIALITY V12.1 */
(function () {
    "use strict";

    var TRACK_START_AGE = 10;
    var MELEE_ROLL_AGE = 15;
    var RANGED_ROLL_AGE = 18;
    var TRACK_SCHEMA = 2;

    var MELEE_SPEC = {
        knife: 6,
        sword: 6,
        waki: 6,
        powerkatana: 6,
        gsword: 8,
        gaxe: 8,
        azuk: 8,
        mal: 8
    };

    var RANGED_SPEC = {
        pistol: 1,
        revolver: 1,
        r55: 1,
        rifle: 2,
        rifle50: 2,
        prifle: 2,
        shotgun: 2,
        coil: 3,
        plasma: 3,
        cybercannon: 3,
        neme: 3,
        automaticrifle: 4,
        minigun: 4
    };

    function num(value, fallback) {
        var n = Number(value);
        return Number.isFinite(n) ? n : (fallback || 0);
    }

    function weaponKey(value) {
        return (typeof value === "string" && value.length > 0) ? value : "none";
    }

    function weaponFor(npc, kind) {
        if (!npc) return "none";
        return weaponKey(kind === "melee" ? npc.meleeweapon : npc.weapon);
    }

    function mapFor(kind) {
        return kind === "melee" ? MELEE_SPEC : RANGED_SPEC;
    }

    function specFor(weapon, kind) {
        var map = mapFor(kind);
        var key = weaponKey(weapon);
        return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : 0;
    }

    function domainFor(weapon) {
        var key = weaponKey(weapon);
        if (Object.prototype.hasOwnProperty.call(MELEE_SPEC, key)) return "melee";
        if (Object.prototype.hasOwnProperty.call(RANGED_SPEC, key)) return "ranged";
        return null;
    }

    function rollAge(kind) {
        return kind === "melee" ? MELEE_ROLL_AGE : RANGED_ROLL_AGE;
    }

    function inTrackingWindow(npc, kind) {
        var age = num(npc && npc.age, -1);
        return age >= TRACK_START_AGE && age < rollAge(kind);
    }

    function isEligibleChild(npc) {
        return !!npc && npc.mychild === true;
    }

    function ensureRoot(npc) {
        if (!npc.raanaChildSpecTrack || typeof npc.raanaChildSpecTrack !== "object" || num(npc.raanaChildSpecTrack.schema, 0) !== TRACK_SCHEMA) {
            npc.raanaChildSpecTrack = { schema: TRACK_SCHEMA };
        }
        return npc.raanaChildSpecTrack;
    }

    function newCycle(npc, kind, naturalStart, overrideWeapon) {
        var weapon = weaponKey(overrideWeapon === undefined ? weaponFor(npc, kind) : overrideWeapon);
        return {
            schema: TRACK_SCHEMA,
            startAge: TRACK_START_AGE,
            rollAge: rollAge(kind),
            startWeapon: weapon,
            continuous: naturalStart === true && specFor(weapon, kind) > 0,
            naturalStart: naturalStart === true,
            training: {},
            combat: {},
            lastTrainKey: null,
            lastCombatKey: null,
            resolved: false
        };
    }

    function cycleFor(npc, kind) {
        var root = ensureRoot(npc);
        var cycle = root[kind];
        if (!cycle || typeof cycle !== "object" || num(cycle.schema, 0) !== TRACK_SCHEMA || num(cycle.rollAge, -1) !== rollAge(kind)) {
            return null;
        }
        /* V15.31: old builds stored an ever-growing key dictionary for every
           training/combat session. Only the immediately previous key is needed
           to suppress duplicate calls from the same session. Compact legacy
           saves in place so SugarCube history no longer clones those maps. */
        if (cycle.trainSeen && typeof cycle.trainSeen === "object") delete cycle.trainSeen;
        if (cycle.combatSeen && typeof cycle.combatSeen === "object") delete cycle.combatSeen;
        if (!Object.prototype.hasOwnProperty.call(cycle, "lastTrainKey")) cycle.lastTrainKey = null;
        if (!Object.prototype.hasOwnProperty.call(cycle, "lastCombatKey")) cycle.lastCombatKey = null;
        return cycle;
    }

    function createLateCycle(npc, kind, weapon) {
        var root = ensureRoot(npc);
        var cycle = newCycle(npc, kind, false, weapon);
        root[kind] = cycle;
        return cycle;
    }

    function checkKindContinuity(npc, kind) {
        if (!isEligibleChild(npc) || !inTrackingWindow(npc, kind)) return null;

        var age = num(npc.age, -1);
        var current = weaponFor(npc, kind);
        var cycle = cycleFor(npc, kind);

        if (!cycle) {
            if (age === TRACK_START_AGE && specFor(current, kind) > 0) {
                cycle = newCycle(npc, kind, true, current);
                ensureRoot(npc)[kind] = cycle;
            }
            else if (age === TRACK_START_AGE && current === "none") {
                /* The child may still equip the first weapon while age 10. */
                return null;
            }
            else {
                cycle = createLateCycle(npc, kind, current);
            }
        }

        if (cycle.startWeapon !== current || specFor(current, kind) <= 0) {
            cycle.continuous = false;
        }
        return cycle;
    }

    setup.raanaChildSpecWeaponSpec = function (weapon, kind) {
        return specFor(weapon, kind);
    };

    setup.raanaChildSpecWeaponDomain = function (weapon) {
        return domainFor(weapon);
    };

    setup.raanaChildSpecCheckContinuity = function (npc) {
        if (!isEligibleChild(npc)) return;
        if (inTrackingWindow(npc, "melee")) checkKindContinuity(npc, "melee");
        if (inTrackingWindow(npc, "ranged")) checkKindContinuity(npc, "ranged");
    };

    setup.raanaChildSpecEquipmentChanged = function (npc, kind, newWeapon) {
        if (!isEligibleChild(npc) || !inTrackingWindow(npc, kind)) return;

        var age = num(npc.age, -1);
        var newKey = weaponKey(newWeapon);
        var cycle = cycleFor(npc, kind);

        if (!cycle) {
            if (age === TRACK_START_AGE && specFor(newKey, kind) > 0) {
                cycle = newCycle(npc, kind, true, newKey);
                ensureRoot(npc)[kind] = cycle;
                return;
            }
            cycle = createLateCycle(npc, kind, newKey);
        }

        if (cycle.startWeapon !== newKey || specFor(newKey, kind) <= 0) {
            cycle.continuous = false;
        }
    };

    setup.raanaChildSpecTraining = function (npc, kind) {
        if (!isEligibleChild(npc) || !inTrackingWindow(npc, kind)) return;
        var cycle = checkKindContinuity(npc, kind);
        if (!cycle) return;

        var weapon = weaponFor(npc, kind);
        if (specFor(weapon, kind) <= 0) return;

        var V = State.variables;
        var sessionKey = String(num(V.days, 0)) + ":" + String(num(V.trained, 0)) + ":" + kind + ":" + weapon;
        if (cycle.lastTrainKey === sessionKey) return;
        cycle.lastTrainKey = sessionKey;
        cycle.training[weapon] = num(cycle.training[weapon], 0) + 1;
    };

    setup.raanaChildSpecCombatUse = function (npc, weapon, explicitBattleKey) {
        if (!isEligibleChild(npc)) return;
        var kind = domainFor(weapon);
        if (!kind || !inTrackingWindow(npc, kind)) return;
        var cycle = checkKindContinuity(npc, kind);
        if (!cycle) return;

        var keyWeapon = weaponKey(weapon);
        if (specFor(keyWeapon, kind) <= 0) return;

        var V = State.variables;
        var battleKey = explicitBattleKey;
        if (typeof battleKey !== "string" || battleKey.length === 0) {
            battleKey = "combat:" + String(num(V.days, 0)) + ":" + String(num(V.mybattles, 0)) + ":" + String(num(V.combat, 0));
        }
        var seenKey = battleKey + ":" + kind + ":" + keyWeapon;
        if (cycle.lastCombatKey === seenKey) return;
        cycle.lastCombatKey = seenKey;
        cycle.combat[keyWeapon] = num(cycle.combat[keyWeapon], 0) + 1;
    };

    setup.raanaChildSpecArenaCombat = function (npc) {
        if (!isEligibleChild(npc) || !inTrackingWindow(npc, "melee")) return;
        var V = State.variables;
        var weapon = weaponFor(npc, "melee");
        var key = "arena:" + String(num(V.days, 0)) + ":" + String(num(npc.battles, 0));
        setup.raanaChildSpecCombatUse(npc, weapon, key);
    };

    setup.raanaChildSpecActiveForWeapon = function (npc, weapon) {
        if (!isEligibleChild(npc)) return 0;
        var kind = domainFor(weapon);
        if (kind === "melee") return num(npc.raanaChildMeleeSpec, 0);
        if (kind === "ranged") return num(npc.raanaChildRangedSpec, 0);
        return 0;
    };

    function resolveBirthday(npc, kind) {
        var cycle = cycleFor(npc, kind);
        var weapon = weaponFor(npc, kind);

        if (!cycle) {
            cycle = createLateCycle(npc, kind, weapon);
        }
        if (cycle.resolved === true) return null;

        var speciality = specFor(weapon, kind);
        if (cycle.startWeapon !== weapon || speciality <= 0) {
            cycle.continuous = false;
        }

        var base = cycle.continuous === true && cycle.naturalStart === true ? 5 : 0;
        var training = num(cycle.training && cycle.training[weapon], 0);
        var combat = num(cycle.combat && cycle.combat[weapon], 0);
        var chance = Math.max(0, Math.min(100, base + training + combat));
        var roll = Math.floor(Math.random() * 100) + 1;
        var success = speciality > 0 && chance > 0 && roll <= chance;

        if (success) {
            if (kind === "melee") npc.raanaChildMeleeSpec = speciality;
            else npc.raanaChildRangedSpec = speciality;

            /* Vanilla has one traitweapon field. Keep the first childhood
               speciality there for compatibility; the other domain lives in
               its dedicated field and is selected dynamically in combat. */
            if (num(npc.traitweapon, 0) <= 0) {
                npc.traitweapon = speciality;
            }
        }

        npc.raanaChildSpecLastRoll = {
            day: num(State.variables.days, 0),
            age: num(npc.age, 0),
            kind: kind,
            weapon: weapon,
            speciality: speciality,
            base: base,
            training: training,
            combat: combat,
            chance: chance,
            roll: roll,
            success: success
        };

        cycle.resolved = true;
        return npc.raanaChildSpecLastRoll;
    }

    setup.raanaChildSpecNaturalBirthday = function (npc) {
        if (!isEligibleChild(npc)) return null;
        var age = num(npc.age, -1);
        if (age === MELEE_ROLL_AGE) return resolveBirthday(npc, "melee");
        if (age === RANGED_ROLL_AGE) return resolveBirthday(npc, "ranged");
        return null;
    };

    setup.raanaCompactLegacyChildSpecState = function () {
        var V = State.variables;
        if (!V || V.raanaChildSpecCompactedV1531 === true) return 0;
        var root = (V.npc && typeof V.npc === "object") ? V.npc : {};
        var removed = 0;
        Object.keys(root).forEach(function (key) {
            var npc = root[key];
            var track = npc && npc.raanaChildSpecTrack;
            if (!track || typeof track !== "object") return;
            ["melee", "ranged"].forEach(function (kind) {
                var cycle = track[kind];
                if (!cycle || typeof cycle !== "object") return;
                if (cycle.trainSeen && typeof cycle.trainSeen === "object") { delete cycle.trainSeen; removed++; }
                if (cycle.combatSeen && typeof cycle.combatSeen === "object") { delete cycle.combatSeen; removed++; }
                if (!Object.prototype.hasOwnProperty.call(cycle, "lastTrainKey")) cycle.lastTrainKey = null;
                if (!Object.prototype.hasOwnProperty.call(cycle, "lastCombatKey")) cycle.lastCombatKey = null;
            });
        });
        V.raanaChildSpecCompactedV1531 = true;
        return removed;
    };
}());



/* RAANA CHILD NITOJUTSU + WEAPON DOMAINS V13.48 */
(function () {
    "use strict";

    var MELEE_WEAPONS = {
        fists:1, natural:1, whipstick:1, knife:1, ss:1, staff:1,
        waki:1, sword:1, powerkatana:1, sledge:1, gsword:1, gaxe:1,
        spear:1, hal:1, iceblade:1, mal:1, azuk:1
    };

    var RANGED_WEAPONS = {
        pistol:1, revolver:1, r55:1, rifle:1, rifle50:1, prifle:1,
        shotgun:1, coil:1, plasma:1, cybercannon:1, neme:1,
        automaticrifle:1, minigun:1, gl:1, machine40:1, tank100:1,
        crossbow:1, nspit:1, psi:1
    };

    function num(value, fallback) {
        var n = Number(value);
        return Number.isFinite(n) ? n : (fallback || 0);
    }

    function weaponKey(value) {
        return (typeof value === "string" && value.length > 0) ? value : "none";
    }

    function isNitoBlade(value) {
        var key = weaponKey(value);
        return key === "waki" || key === "powerkatana";
    }

    setup.raanaWeaponDomain = function (weapon) {
        var key = weaponKey(weapon);
        if (Object.prototype.hasOwnProperty.call(MELEE_WEAPONS, key)) return "melee";
        if (Object.prototype.hasOwnProperty.call(RANGED_WEAPONS, key)) return "ranged";
        return null;
    };

    setup.raanaNitoDailyCheck = function (npc) {
        if (!npc || npc.mychild !== true) return;
        var age = num(npc.age, -1);
        if (age < 10 || age >= 18) return;

        if (!npc.raanaNitoTrack || typeof npc.raanaNitoTrack !== "object") {
            npc.raanaNitoTrack = {
                startAge: age,
                continuousBlade: isNitoBlade(npc.meleeweapon),
                lastCheckedDay: null
            };
        }

        var V = State.variables;
        var dayKey = String(num(V.days, num(V.day, 0)));
        if (npc.raanaNitoTrack.lastCheckedDay === dayKey) return;
        npc.raanaNitoTrack.lastCheckedDay = dayKey;

        if (!isNitoBlade(npc.meleeweapon)) {
            npc.raanaNitoTrack.continuousBlade = false;
        }
    };

    setup.raanaNitoEducation = function (educator, pupil) {
        if (!educator || !pupil || pupil.mychild !== true) return;
        if (num(educator.traitrel, 0) !== 9) return;
        if (num(pupil.age, -1) >= 18) return;

        var V = State.variables;
        var dayKey = String(num(V.days, num(V.day, 0)));
        if (pupil.raanaNitoLastRedTideEduDay === dayKey) return;

        pupil.raanaNitoLastRedTideEduDay = dayKey;
        pupil.raanaNitoRedTideSessions = num(pupil.raanaNitoRedTideSessions, 0) + 1;
    };

    setup.raanaNitoBirthday = function (npc) {
        if (!npc || npc.mychild !== true || num(npc.age, -1) !== 18) return false;
        if (num(npc.raanaNitojutsu, 0) >= 1) return true;

        var track = npc.raanaNitoTrack;
        var bladeOk = !!track && track.continuousBlade === true && isNitoBlade(npc.meleeweapon);
        var lessonsOk = num(npc.raanaNitoRedTideSessions, 0) >= 10;

        if (bladeOk && lessonsOk) {
            npc.raanaNitojutsu = 1;
            npc.raanaNitoUnlockedDay = num(State.variables.days, 0);
            return true;
        }
        return false;
    };
}());




/* RAANA DUAL POWER KATANA + NITO 50PCT V13.49 */
(function () {
    "use strict";

    function num(value, fallback) {
        var n = Number(value);
        return Number.isFinite(n) ? n : (fallback || 0);
    }

    function isNitoBlade(value) {
        return value === "waki" || value === "powerkatana";
    }

    /* A Red Tide education requirement means distinct DAYS assigned to a
       Red Tide Educator, not successful education rolls.  Keep the old
       Sessions field mirrored for save compatibility with V13.48. */
    setup.raanaNitoEducation = function (educator, pupil) {
        if (!educator || !pupil || pupil.mychild !== true) return;
        if (num(educator.traitrel, 0) !== 9) return;
        if (num(pupil.age, -1) >= 18) return;

        var V = State.variables;
        var dayKey = String(num(V.days, num(V.day, 0)));
        if (pupil.raanaNitoLastRedTideEduDay === dayKey) return;

        pupil.raanaNitoLastRedTideEduDay = dayKey;
        var oldDays = Math.max(
            num(pupil.raanaNitoRedTideDays, 0),
            num(pupil.raanaNitoRedTideSessions, 0)
        );
        pupil.raanaNitoRedTideDays = oldDays + 1;
        pupil.raanaNitoRedTideSessions = pupil.raanaNitoRedTideDays;
    };

    /* One natural-18th-birthday mastery roll only.  Existing V13.48
       characters that already own the trait keep it. */
    setup.raanaNitoBirthday = function (npc) {
        if (!npc || npc.mychild !== true || num(npc.age, -1) !== 18) return false;
        if (num(npc.raanaNitojutsu, 0) >= 1) return true;
        if (npc.raanaNitoRollResolved === true) {
            return !!(npc.raanaNitoLastRoll && npc.raanaNitoLastRoll.success === true);
        }

        var track = npc.raanaNitoTrack;
        var bladeOk = !!track && track.continuousBlade === true && isNitoBlade(npc.meleeweapon);
        var days = Math.max(
            num(npc.raanaNitoRedTideDays, 0),
            num(npc.raanaNitoRedTideSessions, 0)
        );
        var lessonsOk = days >= 10;
        var roll = null;
        var success = false;

        if (bladeOk && lessonsOk) {
            roll = Math.floor(Math.random() * 100) + 1;
            success = roll <= 50;
        }

        npc.raanaNitoRollResolved = true;
        npc.raanaNitoLastRoll = {
            day: num(State.variables.days, 0),
            age: 18,
            redTideDays: days,
            bladeContinuity: bladeOk,
            educationRequirement: lessonsOk,
            chance: (bladeOk && lessonsOk) ? 50 : 0,
            roll: roll,
            success: success
        };

        if (success) {
            npc.raanaNitojutsu = 1;
            npc.raanaNitoUnlockedDay = num(State.variables.days, 0);
        }
        return success;
    };

    /* Register the synthetic dual weapon in the public domain helpers added
       by the earlier child-speciality patches. */
    if (!setup.raanaDualPowerKatanaDomainWrapped) {
        var oldDomain = setup.raanaWeaponDomain;
        setup.raanaWeaponDomain = function (weapon) {
            if (weapon === "dualpowerkatana") return "melee";
            return (typeof oldDomain === "function") ? oldDomain(weapon) : null;
        };
        setup.raanaDualPowerKatanaDomainWrapped = true;
    }

    if (!setup.raanaDualPowerKatanaChildSpecWrapped) {
        var oldActiveSpec = setup.raanaChildSpecActiveForWeapon;
        setup.raanaChildSpecActiveForWeapon = function (npc, weapon) {
            if (weapon === "dualpowerkatana" && npc && npc.mychild === true) {
                return num(npc.raanaChildMeleeSpec, 0);
            }
            return (typeof oldActiveSpec === "function") ? oldActiveSpec(npc, weapon) : 0;
        };
        setup.raanaDualPowerKatanaChildSpecWrapped = true;
    }
}());



/* RAANA CLASSROOM LEARNING + DAILY RESOLUTION V0.17 */
setup.raanaClassroomTeacherMod = function(stat) {
    stat = Number(stat) || 0;
    if (stat < 30) return -15;
    if (stat < 45) return -10;
    if (stat < 60) return -5;
    if (stat < 75) return 0;
    if (stat < 90) return 5;
    if (stat < 105) return 10;
    if (stat < 120) return 15;
    return 20;
};

setup.raanaClassroomDistanceMultiplier = function(distance) {
    distance = Math.max(0, Number(distance) || 0);
    if (distance <= 0) return 0;
    if (distance <= 5) return distance * 0.02;
    if (distance <= 15) return 0.10 + (distance - 5) * 0.01;
    if (distance <= 30) return 0.20 + (distance - 15) * 0.02;
    if (distance < 50) return 0.50 + (distance - 30) * 0.025;
    return 1;
};

/* RAANA CLASSROOM FULL LIBRARIES V15.44 */
setup.raanaClassroomFullLibraryCount = function() {
    var V = State.variables;
    if (!V || !V.mch || typeof V.mch !== "object") return 0;

    var count = 0;
    Object.keys(V.mch).forEach(function(key) {
        var room = V.mch[key];
        if (!room || typeof room !== "object" || Number(room.type) !== 42) return;

        if (Number(room.level) >= 1 &&
            Number(room.level2) >= 4 &&
            Number(room.furn3) >= 3 &&
            Number(room.furn4) >= 8 &&
            Number(room.furn10) >= 6) {
            count += 1;
        }
    });
    return count;
};

setup.raanaClassroomLibraryBonus = function() {
    return setup.raanaClassroomFullLibraryCount() * 2;
};

/* RAANA CLASSROOM PROGRESSIVE CHANCE V15.61 */
setup.raanaClassroomSkillChanceCap = function(value, chance) {
    value = Number(value) || 0;
    chance = Math.max(0, Number(chance) || 0);
    if (value >= 175) return Math.min(chance, 5);
    if (value >= 150) return Math.min(chance, 15);
    if (value >= 130) return Math.min(chance, 30);
    return chance;
};

setup.raanaClassroomLearningChance = function(studentValue, teacherCap, teacherStat, classroomLevel, assisted, mode, libraryBonus) {
    studentValue = Number(studentValue) || 0;
    teacherCap = Number(teacherCap) || 0;
    classroomLevel = Number(classroomLevel) || 0;
    mode = Number(mode) || 0;
    libraryBonus = Math.max(0, Number(libraryBonus) || 0);

    var teacherMod = setup.raanaClassroomTeacherMod(teacherStat);
    var classroomMod = classroomLevel >= 2 ? 5 : 0;
    var assistMod = assisted ? 5 : 0;
    var modeMod = 0;
    if (mode === 1) modeMod = -10;       // Loving
    else if (mode === 3) modeMod = 10;  // Discipline

    var rawRoll = 30 + teacherMod + classroomMod + assistMod + modeMod;
    rawRoll = Math.max(0, rawRoll);
    var distance = Math.max(0, teacherCap - studentValue);
    var multiplier = setup.raanaClassroomDistanceMultiplier(distance);
    var finalChance = distance > 0
        ? Math.min(100, (rawRoll * multiplier) + libraryBonus)
        : 0;
    finalChance = setup.raanaClassroomSkillChanceCap(studentValue, finalChance);

    return {
        base: 30,
        teacherMod: teacherMod,
        classroomMod: classroomMod,
        assistMod: assistMod,
        modeMod: modeMod,
        libraryBonus: libraryBonus,
        rawRoll: rawRoll,
        distance: distance,
        multiplier: multiplier,
        chance: finalChance
    };
};

setup.raanaClassroomTraitIsActive = function(teacher, trait) {
    if (!teacher || !trait) return false;
    var value = Number(teacher[trait.key]);
    if (!Number.isFinite(value)) return false;
    if (trait.activeMin !== undefined && value < Number(trait.activeMin)) return false;
    if (trait.activeMax !== undefined && value > Number(trait.activeMax)) return false;
    return true;
};

setup.raanaClassroomTraitLearningChance = function(studentValue, teacherValue, direction, teacherStat, classroomLevel, assisted, mode, libraryBonus) {
    studentValue = Number(studentValue) || 0;
    teacherValue = Number(teacherValue) || 0;
    direction = Number(direction) < 0 ? -1 : 1;

    // Reuse the exact same learning curve as course stats. For traits that
    // improve downward (Exhibitionist), mirror both values around 100 first.
    if (direction < 0) {
        studentValue = 100 - studentValue;
        teacherValue = 100 - teacherValue;
    }

    return setup.raanaClassroomLearningChance(
        studentValue,
        teacherValue,
        teacherStat,
        classroomLevel,
        assisted,
        mode,
        libraryBonus
    );
};

setup.raanaClassroomRoll = function(chance) {
    chance = Math.max(0, Math.min(100, Number(chance) || 0));
    return Math.random() * 100 < chance;
};

setup.raanaClassroomDisciplineChance = function(studentDiscipline, teacherDiscipline, mode) {
    studentDiscipline = Number(studentDiscipline) || 0;
    teacherDiscipline = Number(teacherDiscipline) || 0;
    mode = Number(mode) || 0;

    if (studentDiscipline >= teacherDiscipline) return 0;
    if (mode === 1) return 0;   // Loving
    if (mode === 2) return setup.raanaClassroomSkillChanceCap(studentDiscipline, 10);  // Normal
    if (mode === 3) return setup.raanaClassroomSkillChanceCap(studentDiscipline, 20);  // Discipline
    return 0;
};

setup.raanaClassroomEligibleNormalTraits = function(student) {
    if (!student || typeof student !== "object") return [];

    return Object.keys(student).filter(function(key) {
        if (key.indexOf("trait") !== 0) return false;
        var value = Number(student[key]);
        return Number.isFinite(value) && value >= 50 && value < 100;
    });
};

setup.raanaClassroomPickRandomNormalTrait = function(student) {
    var eligible = setup.raanaClassroomEligibleNormalTraits(student);
    if (eligible.length === 0) return null;
    return eligible[Math.floor(Math.random() * eligible.length)];
};

setup.raanaClassroomCourseConfig = {
    1: {
        name: "Domestic",
        core: "discipline",
        stats: [
            { key: "domestic", label: "Domestic" },
            { key: "garden", label: "Gardening" },
            { key: "discipline", label: "Discipline" }
        ],
        traits: [
            { key: "traitperf", label: "Perfectionist", direction: 1, activeMin: 90 },
            { key: "traitwork", label: "Workaholic", direction: 1, activeMin: 75 }
        ]
    },
    2: {
        name: "Education",
        core: "int",
        stats: [
            { key: "tech", label: "Science" },
            { key: "aca", label: "Academics" },
            { key: "int", label: "Intelligence" }
        ],
        traits: [
            { key: "traitnerd", label: "Nerd", direction: 1, activeMin: 75 },
            { key: "traittech", label: "Techie", direction: 1, activeMin: 51 }
        ]
    },
    3: {
        name: "Administration",
        core: "int",
        stats: [
            { key: "admin", label: "Administration" },
            { key: "discipline", label: "Discipline" },
            { key: "int", label: "Intelligence" }
        ],
        traits: [
            { key: "traitperf", label: "Perfectionist", direction: 1, activeMin: 90 },
            { key: "traitmat", label: "Materialistic", direction: 1, activeMin: 51 }
        ]
    },
    4: {
        name: "Survival",
        core: "dex",
        stats: [
            { key: "survival", label: "Survival" },
            { key: "med", label: "Medicine" },
            { key: "dex", label: "Dexterity" }
        ],
        traits: [
            { key: "traitscav", label: "Scavenger", direction: 1, activeMin: 51 },
            { key: "traitjag", label: "Jaeger", direction: 1, activeMin: 50 }
        ]
    },
    5: {
        name: "Corruption",
        core: "charisma",
        stats: [
            { key: "likesadist", label: "Corruption" },
            { key: "oralxp", label: "Oral" },
            { key: "charisma", label: "Charisma" }
        ],
        traits: [
            { key: "traitshame", label: "Exhibitionist", direction: -1, activeMax: 24 },
            { key: "traitperv", label: "Perverted", direction: 1, activeMin: 51 }
        ],
        disallowLoving: true
    }
};

setup.raanaClassroomResolveDay = function() {
    var V = State.variables;
    if (!V.mch || !V.mch.classroom) return null;

    var room = V.mch.classroom;
    var day = Number(V.days) || 0;

    if (Number(room.lessonday) === day) {
        return room.lastreport || null;
    }

    // The first class-end check consumes today's lesson even if setup is invalid.
    // This prevents assigning a teacher after 15:00 and retroactively teaching.
    room.lessonday = day;

    var courseId = Number(room.course) || 0;
    var mode = Number(room.mode) || 0;
    var config = setup.raanaClassroomCourseConfig[courseId];
    var npcRoot = (V.npc && typeof V.npc === "object") ? V.npc : {};
    var npcs = Object.keys(npcRoot).map(function(key) { return npcRoot[key]; }).filter(function(npc) { return !!npc; });
    var teacher = npcs.find(function(npc) {
        return Number(npc.dayblock) === 201;
    });
    var students = npcs.filter(function(npc) {
        return Number(npc.dayblock) === 200;
    });

    var report = {
        day: day,
        course: config ? config.name : null,
        mode: mode,
        teacher: teacher ? teacher.actnpc : null,
        assisted: Number(room.assistday) === day,
        status: "ok",
        students: []
    };
    room.lastreport = report;

    if (Number(room.level) < 1) {
        report.status = "no-classroom";
        return report;
    }
    if (!config) {
        report.status = "no-course";
        return report;
    }
    if (mode < 1 || mode > 3) {
        report.status = "no-mode";
        return report;
    }
    if (config.disallowLoving && mode === 1) {
        report.status = "invalid-mode";
        return report;
    }
    if (!teacher) {
        report.status = "no-teacher";
        return report;
    }
    if (students.length === 0) {
        report.status = "no-students";
        return report;
    }

    var level = Number(room.level) || 0;
    var assisted = Number(room.assistday) === day;
    var libraryBonus = setup.raanaClassroomLibraryBonus();
    var teacherQuality = Number(teacher[config.core]) || 0;
    var teacherDiscipline = Number(teacher.discipline) || 0;
    report.libraryBonus = libraryBonus;

    students.forEach(function(student) {
        // No copy is needed: every roll is resolved before any delta is applied,
        // so the student object itself is still the untouched start-of-lesson state.
        // V15.31 removes the old full-NPC clone performed once per student.
        var start = student;

        var deltas = {};
        var results = [];
        var addDelta = function(key, amount, label) {
            deltas[key] = (deltas[key] || 0) + amount;
            results.push({ key: key, label: label, delta: amount });
        };

        // Main course rolls: one independent roll per listed subject/attribute.
        /* RAANA CHILD INHERITED CLASSROOM V15.64 */
        config.stats.forEach(function(subject) {
            var studentValue = Number(start[subject.key]) || 0;
            var teacherCap = Number(teacher[subject.key]) || 0;
            teacherCap = setup.raanaClassroomTeacherCapV1564(student, subject.key, teacherCap);
            var rollInfo = setup.raanaClassroomLearningChance(
                studentValue,
                teacherCap,
                teacherQuality,
                level,
                assisted,
                mode,
                libraryBonus
            );
            rollInfo.chance = setup.raanaClassroomOrdinaryOvercapChanceV1565(
                student,
                subject.key,
                studentValue,
                rollInfo.chance
            );
            rollInfo.chance = setup.raanaTeenClassroomChanceV1608(
                student,
                subject.key,
                studentValue,
                rollInfo.chance
            );
            var normalSuccess = setup.raanaClassroomRoll(rollInfo.chance);
            var inheritedAttempt = setup.raanaInheritedTrainingAttemptV1564(
                student,
                subject.key,
                studentValue,
                0,
                normalSuccess,
                "classroom",
                teacherCap
            );
            if (inheritedAttempt.success) addDelta(subject.key, 1, subject.label);
        });

        // Course-specific trait rolls. Each trait is teachable only when the
        // teacher has that exact trait active. Chance uses the same distance
        // curve, teacher-quality modifier, room bonus, assistance and mode
        // modifier as the main course stats.
        config.traits.forEach(function(trait) {
            if (!setup.raanaClassroomTraitIsActive(teacher, trait)) return;

            var studentValue = Number(start[trait.key]) || 0;
            var teacherValue = Number(teacher[trait.key]) || 0;
            var rollInfo = setup.raanaClassroomTraitLearningChance(
                studentValue,
                teacherValue,
                trait.direction,
                teacherQuality,
                level,
                assisted,
                mode,
                libraryBonus
            );
            if (setup.raanaClassroomRoll(rollInfo.chance)) {
                addDelta(trait.key, trait.direction, trait.label);
            }
        });

        // Independent teaching-mode Discipline roll.
        var startDiscipline = Number(start.discipline) || 0;
        var disciplineChance = setup.raanaClassroomDisciplineChance(
            startDiscipline,
            teacherDiscipline,
            mode
        );
        disciplineChance = setup.raanaClassroomOrdinaryOvercapChanceV1565(
            student,
            "discipline",
            startDiscipline,
            disciplineChance
        );
        if (setup.raanaClassroomRoll(disciplineChance)) {
            addDelta("discipline", 1, "Teaching-mode Discipline");
        }

        // Independent Kindness and Willpower rolls.
        if (mode === 1) {
            if (setup.raanaClassroomRoll(15)) addDelta("kind", 1, "Loving Kindness");
            if (setup.raanaClassroomRoll(15)) addDelta("willpower", 1, "Loving Willpower");
        } else if (mode === 3) {
            if (setup.raanaClassroomRoll(15)) addDelta("kind", -1, "Discipline Kindness");
            if (setup.raanaClassroomRoll(15)) addDelta("willpower", -1, "Discipline Willpower");
        }

        // Independent 3% teaching-mode trait roll.
        if (setup.raanaClassroomRoll(3)) {
            if (mode === 1) {
                if ((Number(start.traitpure) || 0) < 100) {
                    addDelta("traitpure", 1, "Pure");
                }
            } else if (mode === 2) {
                var chosen = setup.raanaClassroomPickRandomNormalTrait(start);
                if (chosen) addDelta(chosen, 1, "Normal random trait");
            } else if (mode === 3) {
                if ((Number(start.traitpure) || 0) > 0) {
                    addDelta("traitpure", -1, "Malevolent");
                }
            }
        }

        // Apply all independent results only after every roll is finished.
        Object.keys(deltas).forEach(function(key) {
            var before = Number(student[key]) || 0;
            var after = before + deltas[key];

            // Character/trait values use their natural 0-100 scale here.
            // Main skills/attributes retain the game's wider numeric range.
            if (key === "kind" || key === "willpower" || key.indexOf("trait") === 0) {
                after = Math.max(0, Math.min(100, after));
            }
            student[key] = after;
        });

        report.students.push({
            actnpc: student.actnpc,
            girlid: student.girlid,
            results: results
        });
    });

    return report;
};


/* RAANA CHILD GENETIC POTENTIAL V13.59 */
(function () {
    "use strict";

    var SKILLS = [
        "aca", "admin", "med", "tech", "occult", "melee", "ranged",
        "domestic", "acro", "dancing", "per", "singing", "garden", "survival"
    ];

    var VANILLA_CAPS = {
        aca: 130, admin: 100, med: 130, tech: 130,
        melee: 130, ranged: 130, domestic: 130, per: 100,
        singing: 80, garden: 130, survival: 100
    };

    function finiteNumber(value) {
        var n = Number(value);
        return Number.isFinite(n) ? n : null;
    }

    function mutation() {
        return Math.floor(Math.random() * 11) - 5;
    }

    function npcRef(npc) {
        if (!npc) return null;
        if (typeof npc.raanaLineageId === "string" && npc.raanaLineageId.length) return npc.raanaLineageId;
        var V = State.variables;
        if (V) {
            var next = Number(V.raanaLineageSerial);
            if (!Number.isFinite(next) || next < 0) next = 0;
            next = Math.floor(next) + 1;
            V.raanaLineageSerial = next;
            npc.raanaLineageId = "L" + String(next);
            return npc.raanaLineageId;
        }
        if (typeof npc.girlname === "string" && npc.girlname.length) return "name:" + npc.girlname;
        return null;
    }

    setup.raanaLineageRef = npcRef;

    function allNpcEntries() {
        var V = State.variables;
        var table = V && V.npc ? V.npc : {};
        return Object.keys(table).map(function (key) { return [key, table[key]]; });
    }

    function findNpcByLineageRef(ref, excludeNpc) {
        if (typeof ref !== "string" || !ref.length || ref === "MC") return null;
        var rows = allNpcEntries();
        for (var i = 0; i < rows.length; i += 1) {
            var npc = rows[i][1];
            if (!npc || npc === excludeNpc) continue;
            if (npc.raanaLineageId === ref) return npc;
        }
        return null;
    }

    function findNpcByName(name, excludeNpc) {
        if (typeof name !== "string" || !name.length) return null;
        var rows = allNpcEntries();
        var found = null;
        for (var i = 0; i < rows.length; i += 1) {
            var npc = rows[i][1];
            if (!npc || npc === excludeNpc || npc.girlname !== name) continue;
            /* Duplicate names are ambiguous. Never guess which NPC is the parent. */
            if (found) return null;
            found = npc;
        }
        return found;
    }

    function storedParentRef(npc, index) {
        if (!npc) return null;
        var refs = Array.isArray(npc.raanaParents) ? npc.raanaParents : [];
        var ref = refs[index];
        var childRef = npcRef(npc);
        if (typeof ref !== "string" || !ref.length || ref === "MC" || ref === childRef) return null;
        return ref;
    }

    function storedParentNpc(npc, index) {
        var ref = storedParentRef(npc, index);
        if (!ref) return null;
        return findNpcByLineageRef(ref, npc);
    }

    function snapshotIsSelf(npc, snap) {
        if (!npc || !snap || snap === "MC" || typeof snap !== "object") return false;
        var childRef = npcRef(npc);
        return typeof snap.raanaLineageId === "string" &&
            snap.raanaLineageId.length > 0 &&
            snap.raanaLineageId === childRef;
    }

    function isMcParentName(name) {
        var V = State.variables;
        return name === "MC" || !!(V && typeof name === "string" && (name === V.pcFirstName || name === V.pcLastName));
    }

    function repairParentRefs(npc) {
        if (!npc || Number(npc.raanaLineageRefsVersion) >= 2) return npc;

        var refs = Array.isArray(npc.raanaParents) ? npc.raanaParents.slice() : [];
        var childRef = npcRef(npc);

        /* Preserve an already-valid lineage ref. Only fall back to names when
           there is no usable stored ref, and never let a child become its own parent. */
        if (refs[0] === childRef) refs[0] = null;
        var motherRef = storedParentRef(npc, 0);
        if (!motherRef) {
            var legacyMother = npc.raanaMotherSnapshot;
            if (legacyMother && typeof legacyMother.raanaLineageId === "string" &&
                legacyMother.raanaLineageId !== childRef) {
                refs[0] = legacyMother.raanaLineageId;
            } else {
                var mother = findNpcByName(npc.mother, npc);
                if (mother) refs[0] = npcRef(mother);
            }
        }

        if (isMcParentName(npc.father)) {
            refs[1] = "MC";
        } else {
            if (refs[1] === childRef) refs[1] = null;
            var fatherRef = storedParentRef(npc, 1);
            if (!fatherRef) {
                var legacyFather = npc.raanaFatherSnapshot;
                if (legacyFather && typeof legacyFather.raanaLineageId === "string" &&
                    legacyFather.raanaLineageId !== childRef) {
                    refs[1] = legacyFather.raanaLineageId;
                } else {
                    var father = findNpcByName(npc.father, npc);
                    if (father) refs[1] = npcRef(father);
                }
            }
        }

        npc.raanaParents = refs;
        npc.raanaLineageRefsReady = true;
        npc.raanaLineageRefsVersion = 2;
        return npc;
    }

    function npcPotential(npc, key) {
        if (!npc) return null;
        var current = finiteNumber(npc[key]);
        var inherited = null;
        if (npc.raanaGeneticCaps && typeof npc.raanaGeneticCaps === "object") inherited = finiteNumber(npc.raanaGeneticCaps[key]);
        if (current === null) return inherited;
        if (inherited === null) return current;
        return Math.max(current, inherited);
    }

    /* Only the values used by the House send-off profile are copied.
       Genetic caps are already stored separately on the child. */
    var SENDOFF_PARENT_STATS = [
        "beauty","likesadist","domestic","garden","discipline","int","admin",
        "charisma","str","maxstamina","melee","ranged","tech","aca","kind",
        "willpower","singing","survival"
    ];

    function parentSnapshot(npc) {
        if (!npc) return null;
        var snap = {
            raanaLineageId: npcRef(npc),
            girlname: npc.girlname,
            last: npc.last,
            sex: npc.sex
        };
        SENDOFF_PARENT_STATS.forEach(function (key) {
            if (npc[key] !== undefined) snap[key] = npc[key];
        });
        return snap;
    }

    setup.raanaParentSnapshot = parentSnapshot;

    function mcPotential(key) {
        var V = State.variables;
        var map = {
            aca: "aca", admin: "masteradmin", med: "medicine", tech: "tech",
            occult: "occult", melee: "melee", ranged: "ranged",
            str: "masterstrength", maxstamina: "masterstamina",
            per: "performance", survival: "survival"
        };
        var variable = map[key];
        if (!variable) return null;
        return finiteNumber(V[variable]);
    }

    setup.raanaGeneticSkillKeys = SKILLS.slice();
    setup.raanaGeneticVanillaCaps = Object.assign({}, VANILLA_CAPS);
    setup.raanaGeneticPotential = function (npc, key) { return npcPotential(npc, key); };

    /* father === null means the MC. Future NPCxNPC conception can pass an NPC. */
    setup.raanaCreateChildGenetics = function (mother, father, sex) {
        var fatherIsMC = !father;
        var male = Number(sex) === 1;

        /* One shared 50/50 donor roll remains for non-physical genetic skills. */
        var useMother = Math.random() < 0.5;
        var donorKind = useMother ? "mother" : "father";
        var donorRef = useMother ? npcRef(mother) : (fatherIsMC ? "MC" : npcRef(father));

        /* Physical inheritance follows the child's sex:
           daughter -> mother, son -> father. */
        var physicalKind = male ? "father" : "mother";
        var physicalRef = male ? (fatherIsMC ? "MC" : npcRef(father)) : npcRef(mother);
        var caps = {};

        function physicalPotential(key) {
            if (!male) return npcPotential(mother, key);
            if (fatherIsMC) return mcPotential(key);
            return npcPotential(father, key);
        }

        SKILLS.forEach(function (key) {
            var base;
            if (key === "melee" || key === "ranged") {
                base = physicalPotential(key);
            } else if (useMother) {
                base = npcPotential(mother, key);
            } else if (fatherIsMC) {
                base = mcPotential(key);
            } else {
                base = npcPotential(father, key);
            }
            if (base !== null) caps[key] = Math.max(0, Math.round(base + mutation()));
        });

        ["str", "maxstamina"].forEach(function (key) {
            var base = physicalPotential(key);
            if (base !== null) caps[key] = Math.max(0, Math.round(base + mutation()));
        });

        return {
            version: 4,
            parents: [npcRef(mother), fatherIsMC ? "MC" : npcRef(father)],
            skillParent: donorKind,
            skillParentRef: donorRef,
            bodyParent: physicalKind,
            bodyParentRef: physicalRef,
            sendoffParentSnapshot: male ? (fatherIsMC ? "MC" : parentSnapshot(father)) : parentSnapshot(mother),
            caps: caps
        };
    };

    setup.raanaEnsureChildGenetics = function (npc) {
        if (!npc || npc.mychild !== true) return npc;

        repairParentRefs(npc);

        /* Genetic caps live on the child. Parent data is migrated at most once
           and is only the compact snapshot used by House send-off. */
        if (npc.raanaGeneticCaps && typeof npc.raanaGeneticCaps === "object") {
            if (npc.raanaSendoffParentSnapshotResolved !== true) {
                var useMother = Number(npc.sex) === 0;
                var legacy = useMother ? npc.raanaMotherSnapshot : npc.raanaFatherSnapshot;
                if (legacy) npc.raanaSendoffParentSnapshot = legacy;
                else if (!useMother && isMcParentName(npc.father)) npc.raanaSendoffParentSnapshot = "MC";
                else {
                    var parentIndex = useMother ? 0 : 1;
                    var parentRef = storedParentRef(npc, parentIndex);
                    var liveParent = parentRef ? findNpcByLineageRef(parentRef, npc) :
                        findNpcByName(useMother ? npc.mother : npc.father, npc);
                    if (liveParent) npc.raanaSendoffParentSnapshot = parentSnapshot(liveParent);
                }

                if (snapshotIsSelf(npc, npc.raanaSendoffParentSnapshot)) {
                    npc.raanaSendoffParentSnapshot = null;
                }
                npc.raanaSendoffParentSnapshotResolved = true;
                delete npc.raanaMotherSnapshot;
                delete npc.raanaFatherSnapshot;
            }
            if (Number(npc.raanaGeneticsVersion) < 4) {
                var male = Number(npc.sex) === 1;
                var physicalSource = npc.raanaSendoffParentSnapshot || null;

                if (snapshotIsSelf(npc, physicalSource)) physicalSource = null;

                if (!physicalSource) {
                    if (male && isMcParentName(npc.father)) {
                        physicalSource = "MC";
                    } else {
                        var physicalIndex = male ? 1 : 0;
                        var physicalRef = storedParentRef(npc, physicalIndex);
                        physicalSource = physicalRef ? findNpcByLineageRef(physicalRef, npc) :
                            findNpcByName(male ? npc.father : npc.mother, npc);
                    }
                }

                if (physicalSource) {
                    ["str", "maxstamina", "melee", "ranged"].forEach(function (key) {
                        var base = physicalSource === "MC" ? mcPotential(key) : npcPotential(physicalSource, key);
                        if (base !== null) npc.raanaGeneticCaps[key] = Math.max(0, Math.round(base + mutation()));
                    });
                }
                npc.raanaGeneticsVersion = 4;
            } else {
                npc.raanaGeneticsVersion = Math.max(4, Number(npc.raanaGeneticsVersion) || 0);
            }
            return npc;
        }

        if (Number(npc.raanaGeneticsVersion) >= 4) return npc;

        var legacyMotherRef = storedParentRef(npc, 0);
        var mother = legacyMotherRef ? findNpcByLineageRef(legacyMotherRef, npc) : findNpcByName(npc.mother, npc);
        if (mother) {
            var g = setup.raanaCreateChildGenetics(mother, null, npc.sex);
            npc.raanaGeneticsVersion = g.version;
            npc.raanaParents = g.parents.slice();
            npc.raanaLineageRefsReady = true;
            npc.raanaSkillParent = g.skillParent;
            npc.raanaSkillParentRef = g.skillParentRef;
            npc.raanaBodyParent = g.bodyParent;
            npc.raanaBodyParentRef = g.bodyParentRef;
            npc.raanaSendoffParentSnapshot = g.sendoffParentSnapshot;
            npc.raanaSendoffParentSnapshotResolved = true;
            npc.raanaGeneticCaps = Object.assign({}, g.caps);
        } else {
            npc.raanaGeneticsVersion = 4;
            npc.raanaParents = Array.isArray(npc.raanaParents) ? npc.raanaParents : [];
            npc.raanaSkillParent = npc.raanaSkillParent || "unknown";
            npc.raanaSkillParentRef = npc.raanaSkillParentRef || null;
            npc.raanaGeneticCaps = {};
            npc.raanaSendoffParentSnapshotResolved = true;
        }
        return npc;
    };

    setup.raanaGeneticCap = function (npc, key, vanillaCap) {
        var base = finiteNumber(vanillaCap);
        if (base === null) base = 0;
        if (!npc || npc.mychild !== true) return base;
        setup.raanaEnsureChildGenetics(npc);
        var inherited = npc.raanaGeneticCaps ? finiteNumber(npc.raanaGeneticCaps[key]) : null;
        if (inherited === null) return base;
        return Math.max(base, inherited);
    };

    setup.raanaGeneticPotentialCap = function (npc, key) {
        if (!npc || npc.mychild !== true) return Infinity;
        setup.raanaEnsureChildGenetics(npc);
        if (!Object.prototype.hasOwnProperty.call(VANILLA_CAPS, key)) return Infinity;
        var inherited = npc.raanaGeneticCaps ? finiteNumber(npc.raanaGeneticCaps[key]) : null;
        var base = VANILLA_CAPS[key];
        if (inherited === null) return base;
        return Math.max(base, inherited);
    };

    setup.raanaInbredChance = function (parentA, parentB) {
        if (!parentA || !parentB) return 0;
        if (parentA.mychild === true) setup.raanaEnsureChildGenetics(parentA);
        if (parentB.mychild === true) setup.raanaEnsureChildGenetics(parentB);
        var a = Array.isArray(parentA.raanaParents) ? parentA.raanaParents.filter(Boolean) : [];
        var b = Array.isArray(parentB.raanaParents) ? parentB.raanaParents.filter(Boolean) : [];
        var shared = [];
        a.forEach(function (ref) {
            if (b.indexOf(ref) >= 0 && shared.indexOf(ref) < 0) shared.push(ref);
        });
        if (shared.length >= 2) return 100;
        if (shared.length === 1) return 50;
        return 0;
    };

    setup.raanaGeneticSummary = function (npc) {
        if (!npc) return null;
        if (npc.mychild === true) setup.raanaEnsureChildGenetics(npc);
        return {
            parents: Array.isArray(npc.raanaParents) ? npc.raanaParents.slice() : [],
            skillParent: npc.raanaSkillParent || null,
            skillParentRef: npc.raanaSkillParentRef || null,
            bodyParent: npc.raanaBodyParent || null,
            bodyParentRef: npc.raanaBodyParentRef || null,
            sendoffParentSnapshot: npc.raanaSendoffParentSnapshot && npc.raanaSendoffParentSnapshot !== "MC" ? Object.assign({}, npc.raanaSendoffParentSnapshot) : (npc.raanaSendoffParentSnapshot || null),
            caps: Object.assign({}, npc.raanaGeneticCaps || {})
        };
    };
}());

/* RAANA NPC X NPC DESCENDANT CONCEPTION V14 */
(function () {
    "use strict";

    function npcRef(npc) {
        if (!npc) return null;
        if (typeof setup.raanaLineageRef === "function") return setup.raanaLineageRef(npc);
        if (typeof npc.raanaLineageId === "string" && npc.raanaLineageId.length) return npc.raanaLineageId;
        if (typeof npc.girlname === "string" && npc.girlname.length) return "name:" + npc.girlname;
        return null;
    }

    function findNpcByRef(ref) {
        if (!ref || ref === "MC") return null;
        var table = State.variables && State.variables.npc ? State.variables.npc : {};
        if (Object.prototype.hasOwnProperty.call(table, ref) && table[ref]) return table[ref];
        var keys = Object.keys(table);
        if (typeof ref === "string" && ref.charAt(0) === "L") {
            for (var li = 0; li < keys.length; li += 1) {
                if (table[keys[li]] && table[keys[li]].raanaLineageId === ref) return table[keys[li]];
            }
        }
        if (typeof ref === "string" && ref.indexOf("name:") === 0) {
            var name = ref.slice(5);
            for (var i = 0; i < keys.length; i += 1) {
                if (table[keys[i]] && table[keys[i]].girlname === name) return table[keys[i]];
            }
        }
        return null;
    }

    setup.raanaNpcRefV14 = npcRef;
    setup.raanaFindNpcByRefV14 = findNpcByRef;

    setup.raanaDirectParentPairV14 = function (a, b) {
        if (!a || !b) return false;
        if (a.mychild === true && typeof setup.raanaEnsureChildGenetics === "function") setup.raanaEnsureChildGenetics(a);
        if (b.mychild === true && typeof setup.raanaEnsureChildGenetics === "function") setup.raanaEnsureChildGenetics(b);
        var ar = npcRef(a);
        var br = npcRef(b);
        var ap = Array.isArray(a.raanaParents) ? a.raanaParents : [];
        var bp = Array.isArray(b.raanaParents) ? b.raanaParents : [];
        return (br && ap.indexOf(br) >= 0) || (ar && bp.indexOf(ar) >= 0);
    };

    setup.raanaPrivateRoomPairOnlyV14 = function (roommates, sleepId) {
        if (!roommates || !Array.isArray(roommates[sleepId])) return false;
        var mhDorm = Number(sleepId) === 70;
        var active = roommates[sleepId].filter(function (npc) {
            return npc && Number(npc.state) >= 1 &&
                (mhDorm ? Number(npc.dayblock) === 703 : Number(npc.sleep) === Number(sleepId));
        });
        return active.length === 2;
    };

    setup.raanaSnapshotParentV14 = function (npc) {
        if (!npc) return null;
        var snap = {
            raanaSelfRef: npcRef(npc),
            actnpc: npc.actnpc,
            girlname: npc.girlname,
            sex: npc.sex,
            body: npc.body,
            mychild: npc.mychild === true,
            raanaParents: Array.isArray(npc.raanaParents) ? npc.raanaParents.slice() : [],
            raanaGeneticCaps: Object.assign({}, npc.raanaGeneticCaps || {})
        };
        var keys = Array.isArray(setup.raanaGeneticSkillKeys) ? setup.raanaGeneticSkillKeys : [];
        keys.forEach(function (key) {
            if (npc[key] !== undefined) snap[key] = npc[key];
        });
        return snap;
    };

    setup.raanaPregnancyFatherV14 = function (mother) {
        if (!mother) return null;
        var ref = mother.raanaPregnancyFatherLockedRef || mother.raanaPregnancyFatherRef;
        if (!ref || ref === "MC") return null;
        return findNpcByRef(ref) || mother.raanaPregnancyFatherLockedSnapshot || mother.raanaPregnancyFatherSnapshot || null;
    };

    setup.raanaRollInbredTraitV14 = function (mother, father) {
        if (!mother || !father || typeof setup.raanaInbredChance !== "function") return 0;
        var chance = Number(setup.raanaInbredChance(mother, father)) || 0;
        if (chance <= 0) return 0;
        if ((Math.floor(Math.random() * 100) + 1) > chance) return 0;
        var severity = [25, 50, 75, 100];
        return severity[Math.floor(Math.random() * severity.length)];
    };

    setup.raanaApplyInbredEffectsV14 = function (npc) {
        if (!npc || npc.raanaInbredAppliedV14 === true) return npc;
        var severity = Number(npc.traitin) || 0;
        function rnd(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
        if (severity === 25) {
            npc.beauty = (Number(npc.beauty) || 0) - rnd(15, 25);
            npc.charisma = (Number(npc.charisma) || 0) - rnd(15, 20);
        } else if (severity === 50) {
            npc.traitaggro = 100;
            npc.kind = (Number(npc.kind) || 0) - 20;
        } else if (severity === 75) {
            npc.traitmental = 100;
            npc.int = (Number(npc.int) || 0) - 15;
            npc.aca = (Number(npc.aca) || 0) - 15;
            npc.tech = (Number(npc.tech) || 0) - 15;
        } else if (severity === 100) {
            npc.orgbody = 9;
            npc.str = rnd(100, 150);
            npc.maxstamina = 100;
            npc.dex = (Number(npc.dex) || 0) - rnd(5, 25);
        }
        npc.raanaInbredAppliedV14 = true;
        return npc;
    };
}());

/* RAANA CHILD FACTION SENDOFF LOGIC V15.5 */
(function () {
    "use strict";
    var PROFILE_DEFS = [
        {id:"kymanto", label:"Kymanto", faction:"kymanto", stats:["beauty","discipline","dancing"], profileLabel:"Beauty + Discipline + Dancing"},
        {id:"cyker", label:"House Cyker", faction:"cyker", stats:["garden","domestic","discipline"], profileLabel:"Gardening + Domestic + Discipline"},
        {id:"republic", label:"Republic", faction:"ikaanos", stats:["int","admin","charisma"], profileLabel:"INT + Administration + Charisma"},
        {id:"skyguard", label:"Skyguard", faction:"ikaanos", stats:["str","stamina","melee","ranged"], profileLabel:"STR + Stamina + Melee + Ranged"},
        {id:"whitehaven", label:"Whitehaven Academy", faction:"his", stats:["int","science","academics"], profileLabel:"INT + Science + Academics"},
        {id:"catholic", label:"Catholic Church", faction:"christian", stats:["discipline","kindness","catholicWill"], profileLabel:"Discipline + Kindness + inverted Willpower"},
        {id:"caliphate", label:"The Caliphate", faction:"muslim", stats:["admin","beauty","singing"], profileLabel:"Administration + Beauty + Singing"},
        {id:"aesir", label:"Aesir", faction:"viking", stats:["str","stamina","melee","ranged"], profileLabel:"STR + Stamina + Melee + Ranged"},
        {id:"preacher", label:"Preacher's Hall", faction:"preacher", stats:["beauty","performance","survival"], profileLabel:"Beauty + Performance + Survival", femaleOnly:true},
        {id:"underworld", label:"The Underworld", faction:"bandit", stats:["str","stamina","survival"], profileLabel:"STR + Stamina + Survival"},
        {id:"carozza", label:"House Carozza", faction:"mob", stats:["survival","str","carozzaKind"], profileLabel:"Survival + Strength + inverted Kindness"}
    ];
    function num(v){ var n=Number(v); return Number.isFinite(n)?n:0; }
    function npcByRef(ref){
        var V=State.variables;if(!ref||!V||!V.npc)return null;if(ref==="MC")return "MC";
        if(typeof ref==="string" && /^av\d+$/.test(ref) && V.npc[ref])return V.npc[ref];
        var keys=Object.keys(V.npc);
        if(typeof ref==="string" && ref.charAt(0)==="L"){
            for(var li=0;li<keys.length;li++){var ln=V.npc[keys[li]];if(ln&&ln.raanaLineageId===ref)return ln;}
        }
        if(typeof ref==="string" && ref.indexOf("name:")===0){var wanted=ref.slice(5);for(var i=0;i<keys.length;i++){if(V.npc[keys[i]]&&V.npc[keys[i]].girlname===wanted)return V.npc[keys[i]];}}
        return null;
    }
    function npcByName(name){var V=State.variables;if(!name||!V||!V.npc)return null;var keys=Object.keys(V.npc);for(var i=0;i<keys.length;i++){var n=V.npc[keys[i]];if(n&&n.girlname===name)return n;}return null;}
    function parentSnapshot(npc){
        if(!npc||npc==="MC")return npc;
        if(typeof setup.raanaParentSnapshot==="function")return setup.raanaParentSnapshot(npc);
        var out={girlname:npc.girlname,last:npc.last,sex:npc.sex};
        ["beauty","likesadist","domestic","garden","discipline","int","admin","charisma","str","maxstamina","melee","ranged","tech","aca","kind","willpower","singing","survival"].forEach(function(k){if(npc[k]!==undefined)out[k]=npc[k];});
        return out;
    }
    function isMcParentName(name){var V=State.variables;return name==="MC"||!!(V&&typeof name==="string"&&(name===V.pcFirstName||name===V.pcLastName));}
    function ensureSendoffParentSnapshot(child){
        if(!child||child.raanaSendoffParentSnapshotResolved===true)return child;
        var useMother=Number(child.sex)===0;
        var legacy=useMother?child.raanaMotherSnapshot:child.raanaFatherSnapshot;
        if(legacy)child.raanaSendoffParentSnapshot=legacy;
        else if(!useMother&&isMcParentName(child.father))child.raanaSendoffParentSnapshot="MC";
        else{
            var refs=Array.isArray(child.raanaParents)?child.raanaParents:[];
            var expectedName=useMother?child.mother:child.father;
            var parent=npcByRef(refs[useMother?0:1]);
            if(parent&&parent!=="MC"&&typeof expectedName==="string"&&expectedName.length&&parent.girlname!==expectedName)parent=null;
            if(!parent)parent=npcByName(expectedName);
            if(parent)child.raanaSendoffParentSnapshot=parentSnapshot(parent);
        }
        child.raanaSendoffParentSnapshotResolved=true;
        delete child.raanaMotherSnapshot;
        delete child.raanaFatherSnapshot;
        return child;
    }
    /* RAANA CHILD SENDOFF QUALITY SCALING V15.46 */
    var SENDOFF_EXCEPTIONAL_STATS = [
        "beauty","str","dexterity","stamina","int","willpower","discipline",
        "charisma","respect","kindness","corruption","academics","admin",
        "medicine","science","occult","melee","ranged","domestic",
        "acrobatics","dancing","performance","singing","garden","survival"
    ];
    function statKey(key){
        if(key==="corruption")return "likesadist";
        if(key==="stamina")return "maxstamina";
        if(key==="dexterity")return "dex";
        if(key==="science")return "tech";
        if(key==="academics")return "aca";
        if(key==="medicine")return "med";
        if(key==="acrobatics")return "acro";
        if(key==="performance")return "per";
        if(key==="kindness"||key==="carozzaKind")return "kind";
        if(key==="catholicWill")return "willpower";
        return key;
    }
    function effectiveStat(child,key){
        if(!child)return 0;
        if(setup.raanaExpandedEnabledV1677("children") && typeof setup.raanaEnsureChildGenetics==="function")setup.raanaEnsureChildGenetics(child);

        var rawKey=statKey(key);
        var current=num(child[rawKey]);

        /* Inverted scores keep their existing raw-stat semantics. */
        if(key==="catholicWill")return 110-current;
        if(key==="carozzaKind")return 110-current;

        var inherited=null;
        if(setup.raanaGeneticsEligibleV16150(child) && child.raanaGeneticCaps && Object.prototype.hasOwnProperty.call(child.raanaGeneticCaps,rawKey)){
            var n=Number(child.raanaGeneticCaps[rawKey]);
            if(Number.isFinite(n))inherited=n;
        }
        return inherited===null?current:Math.max(current,inherited);
    }
    function tier(avg){ if(avg>=130)return{reward:1500,income:50}; if(avg>=115)return{reward:1000,income:30}; if(avg>=100)return{reward:750,income:20}; if(avg>=80)return{reward:500,income:0}; if(avg>=60)return{reward:350,income:0}; return{reward:0,income:0}; }
    function exceptionalStats(child,def){
        var required={};
        def.stats.forEach(function(k){required[statKey(k)]=true;});
        var keys=[],seen={};
        SENDOFF_EXCEPTIONAL_STATS.forEach(function(k){
            var raw=statKey(k);
            if(required[raw]===true||seen[raw]===true)return;
            seen[raw]=true;
            if(effectiveStat(child,k)>=130)keys.push(k);
        });
        return {keys:keys,count:keys.length,bonus:keys.length*5};
    }
    function profile(child,def){
        var vals=def.stats.map(function(k){return effectiveStat(child,k);});
        var sum=vals.reduce(function(a,b){return a+b;},0);
        var baseAvg=vals.length?sum/vals.length:0;
        var exceptional=exceptionalStats(child,def);
        var avg=baseAvg+exceptional.bonus;
        var rw=tier(avg),sexEligible=def.femaleOnly!==true||Number(child&&child.sex)===0;
        return {
            id:def.id,label:def.label,faction:def.faction,profileLabel:def.profileLabel,
            values:vals,baseAverage:baseAvg,average:avg,
            averageText:(Math.round(avg*10)/10).toFixed(Math.abs(avg-Math.round(avg))<0.0001?0:1),
            exceptionalStats:exceptional.keys,exceptionalCount:exceptional.count,exceptionalBonus:exceptional.bonus,
            eligible:sexEligible&&vals.some(function(v){return v>=100;}),reward:rw.reward,income:rw.income
        };
    }
    setup.raanaChildSendoffEffectiveStat=effectiveStat;
    setup.raanaChildSendoffProfiles=function(child){return PROFILE_DEFS.map(function(d){return profile(child,d);});};
    setup.raanaChildSendoffProfile=function(child,id){for(var i=0;i<PROFILE_DEFS.length;i++)if(PROFILE_DEFS[i].id===id)return profile(child,PROFILE_DEFS[i]); return null;};
    setup.raanaAddStandfillVanilla=function(fac,amount){
        if(!fac||amount<=0)return 0; var before=num(fac.standing), add=num(amount); if(num(fac.standing)<=20)add*=2; fac.standfill=num(fac.standfill)+add; fac.power=Math.max(1,num(fac.power));
        if(fac.standfill>=fac.power){
            if(fac.standfill>=fac.power*2){fac.standing=num(fac.standing)+1;fac.power+=1;}
            if(fac.standfill>=fac.power*3){if(num(fac.standing)<=30)fac.standing+=1;fac.power+=1;}
            if(fac.standfill>=fac.power*4){if(num(fac.standing)<=50)fac.standing+=1;fac.power+=1;}
            if(fac.standfill>=fac.power*5){if(num(fac.standing)<=80)fac.standing+=1;fac.power+=1;}
            fac.standfill=0;fac.standing=num(fac.standing)+1;fac.power+=1;
        }
        return num(fac.standing)-before;
    };
    setup.raanaApplyChildSendoff=function(child,id){ var V=State.variables,age=num(child&&child.age); if(!child||child.mychild!==true||age<10||age>=18)throw new Error("Child send-off is only available from age 10 through 17"); var p=setup.raanaChildSendoffProfile(child,id); if(!p||!p.eligible)throw new Error("Child send-off destination is not eligible"); if(!V.faction||!V.faction[p.faction])throw new Error("Child send-off faction target missing: "+p.faction); p.standingGained=setup.raanaAddStandfillVanilla(V.faction[p.faction],p.reward); V.osbal=num(V.osbal)+p.income; return p; };
}());


/* RAANA FACTION LOYALTY SWITCH V16.160 */
setup.raanaFactionLoyaltyEnabledV16160=function(){
    var m=State.variables.raanaModulesV16146;
    return !m||m.faction_loyalty!==false;
};
/* RAANA FACTION LOYALTY V15.6 */
(function () {
    "use strict";
    function num(v){ var n=Number(v); return Number.isFinite(n)?n:0; }
    function clampLoyalty(v,key){ var caps=State.variables.raanaHeirLoyaltyCeilingV16143||{}; return Math.max(0,Math.min(Math.max(200,num(caps[key])),Math.round(num(v)))); }
    function currentFaith(){ var V=State.variables; return V&&V.mcrel?num(V.mcrel.faith):0; }
    var BASE={kymanto:100,cyker:100,whitehaven:100,catholic:50,caliphate:50,aesir:100,preacher:100,underworld:0,carozza:100};

    setup.raanaEnsureLoyalty=function(){
        var V=State.variables;if(!V)return null;var faith=currentFaith();
        if(!V.raanaLoyalty||typeof V.raanaLoyalty!=="object")V.raanaLoyalty={};
        if(Object.prototype.hasOwnProperty.call(V.raanaLoyalty,"republic"))delete V.raanaLoyalty.republic;
        Object.keys(BASE).forEach(function(key){
            if(!Number.isFinite(Number(V.raanaLoyalty[key]))){
                var start=BASE[key];
                if(key==="catholic"&&faith===5)start=150;
                if(key==="caliphate"&&faith===8)start=150;
                V.raanaLoyalty[key]=clampLoyalty(start);
            } else V.raanaLoyalty[key]=clampLoyalty(V.raanaLoyalty[key],key);
        });
        if(!Number.isFinite(Number(V.raanaLoyaltyFaith)))V.raanaLoyaltyFaith=faith;
        else {
            var oldFaith=num(V.raanaLoyaltyFaith);
            if(oldFaith!==faith&&setup.raanaFactionLoyaltyEnabledV16160()){
                if(oldFaith===5)V.raanaLoyalty.catholic=clampLoyalty(V.raanaLoyalty.catholic-100,"catholic");
                if(faith===5)V.raanaLoyalty.catholic=clampLoyalty(V.raanaLoyalty.catholic+100,"catholic");
                if(oldFaith===8)V.raanaLoyalty.caliphate=clampLoyalty(V.raanaLoyalty.caliphate-100,"caliphate");
                if(faith===8)V.raanaLoyalty.caliphate=clampLoyalty(V.raanaLoyalty.caliphate+100,"caliphate");
                V.raanaLoyaltyFaith=faith;
            }
        }
        return V.raanaLoyalty;
    };
    setup.raanaLoyaltyGet=function(key){var L=setup.raanaEnsureLoyalty();return L&&Object.prototype.hasOwnProperty.call(L,key)?clampLoyalty(L[key],key):100;};
    setup.raanaLoyaltyChange=function(key,delta){var L=setup.raanaEnsureLoyalty();if(!L||!Object.prototype.hasOwnProperty.call(L,key))return 0;L[key]=clampLoyalty(Math.min(Math.max(200,num(L[key])),num(L[key])+num(delta)),key);return L[key];};
    setup.raanaLoyaltyMultiplier=function(key){return setup.raanaLoyaltyGet(key)/100;};
    setup.raanaLoyaltyIncomePercent=function(key){return Math.round(setup.raanaLoyaltyMultiplier(key)*100);};
    function republicPower(delta){var V=State.variables;if(!V||!V.faction||!V.faction.ikaanos)return 0;V.faction.ikaanos.power=Math.max(0,num(V.faction.ikaanos.power)+num(delta));return V.faction.ikaanos.power;}

    setup.raanaChildSendoffLoyaltyGain=function(avg){
        avg=num(avg);
        if(avg>=130)return 4;
        if(avg>=100)return 2;
        if(avg>=60)return 1;
        return 0;
    };
    setup.raanaChildSendoffDiplomacyPreview=function(id,avg){
        var gain=setup.raanaChildSendoffLoyaltyGain(avg);
        if(gain<=0)return "none (profile average below 60)";
        switch(id){
            case "kymanto":return "Kymanto Loyalty +"+gain+"; Cyker Loyalty -1";
            case "cyker":return "Cyker Loyalty +"+gain+"; Kymanto Loyalty -1";
            case "republic":return "none";
            case "skyguard":return "Republic Power +10; Carozza Loyalty -1; Underworld Loyalty -1";
            case "whitehaven":return "Whitehaven Academy Loyalty +"+gain;
            case "catholic":return "Catholic Loyalty +"+gain+"; Preacher Loyalty -1";
            case "caliphate":return "Caliphate Loyalty +"+gain;
            case "aesir":return "Aesir Loyalty +"+gain+"; Underworld Loyalty -1";
            case "preacher":return "Preacher Loyalty +"+gain+"; Catholic Loyalty -1";
            case "underworld":return "Underworld Loyalty +"+gain+"; Republic Power -10; Aesir Loyalty -1";
            case "carozza":return "Carozza Loyalty +"+gain+"; Republic Power -10";
            default:return "none";
        }
    };

    var previousApply=setup.raanaApplyChildSendoff;
    if(typeof previousApply!=="function")throw new Error("V15.6 loyalty requires the V15 child send-off engine");
    setup.raanaApplyChildSendoff=function(child,id){
        var p=previousApply(child,id),gain=setup.raanaChildSendoffLoyaltyGain(p.average);setup.raanaEnsureLoyalty();p.loyaltyText=setup.raanaChildSendoffDiplomacyPreview(id,p.average);p.loyaltyApplied=false;p.loyaltyGain=gain;
        if(gain<=0)return p;
        p.loyaltyApplied=true;
        switch(id){
            case "kymanto":setup.raanaLoyaltyChange("kymanto",gain);setup.raanaLoyaltyChange("cyker",-1);break;
            case "cyker":setup.raanaLoyaltyChange("cyker",gain);setup.raanaLoyaltyChange("kymanto",-1);break;
            case "republic":break;
            case "skyguard":republicPower(10);setup.raanaLoyaltyChange("carozza",-1);setup.raanaLoyaltyChange("underworld",-1);break;
            case "whitehaven":setup.raanaLoyaltyChange("whitehaven",gain);break;
            case "catholic":setup.raanaLoyaltyChange("catholic",gain);setup.raanaLoyaltyChange("preacher",-1);break;
            case "caliphate":setup.raanaLoyaltyChange("caliphate",gain);break;
            case "aesir":setup.raanaLoyaltyChange("aesir",gain);setup.raanaLoyaltyChange("underworld",-1);break;
            case "preacher":setup.raanaLoyaltyChange("preacher",gain);setup.raanaLoyaltyChange("catholic",-1);break;
            case "underworld":setup.raanaLoyaltyChange("underworld",gain);republicPower(-10);setup.raanaLoyaltyChange("aesir",-1);break;
            case "carozza":setup.raanaLoyaltyChange("carozza",gain);republicPower(-10);break;
        }
        return p;
    };
    setup.raanaEnsureLoyalty();
}());

/* RAANA DECLARE MASTER V15.7 */
(function () {
    "use strict";
    function num(v){var n=Number(v);return Number.isFinite(n)?n:0;}
    function clampPower(v){return Math.max(0,Math.round(num(v)));}
    function pairKey(a,b){a=String(a||"");b=String(b||"");return a<b?a+"|"+b:b+"|"+a;}

    var META={
        aesir:{name:"Aesir Tribe",fac:"viking",active:1,loyalty:"aesir"},
        kymanto:{name:"The Kymanto Syndicate",fac:"kymanto",active:2,loyalty:"kymanto"},
        cyker:{name:"House Cyker",fac:"cyker",active:3,loyalty:"cyker"},
        preacher:{name:"Preacher's Hall",fac:"preacher",active:6,loyalty:"preacher"},
        underworld:{name:"The Underworld",fac:"bandit",active:7,loyalty:"underworld"},
        republic:{name:"The Republic",fac:"ikaanos",active:8,loyalty:null,republic:true},
        catholic:{name:"The Catholic Church",fac:"christian",active:12,loyalty:"catholic",religious:true,faith:5},
        whitehaven:{name:"Whitehaven Academy",fac:"his",active:14,loyalty:"whitehaven"},
        carozza:{name:"House Carozza",fac:"mob",active:16,loyalty:"carozza"},
        caliphate:{name:"The Caliphate",fac:"muslim",active:18,loyalty:"caliphate",religious:true,faith:8}
    };

    setup.raanaMasterMeta=function(key){return Object.prototype.hasOwnProperty.call(META,key)?META[key]:null;};
    setup.raanaMasterTargetFromActive=function(active){active=num(active);var found=null;Object.keys(META).some(function(k){if(META[k].active===active){found=k;return true;}return false;});return found;};
    setup.raanaMasterFaction=function(key){var V=State.variables,m=setup.raanaMasterMeta(key);return V&&V.faction&&m?V.faction[m.fac]:null;};

    setup.raanaEnsureMaster=function(){
        var V=State.variables;if(!V)return null;
        if(!V.raanaMaster||typeof V.raanaMaster!=="object")V.raanaMaster={};
        var M=V.raanaMaster;
        if(!M.owned||typeof M.owned!=="object")M.owned={};
        Object.keys(META).forEach(function(k){if(typeof M.owned[k]!=="boolean")M.owned[k]=false;});
        if(!M.loyaltyFloor||typeof M.loyaltyFloor!=="object")M.loyaltyFloor={};
        if(!M.enemyPairs||typeof M.enemyPairs!=="object")M.enemyPairs={};
        if(M.relationsInitialized!==true){
            M.enemyPairs[pairKey("kymanto","cyker")]=true;
            M.enemyPairs[pairKey("aesir","underworld")]=true;
            M.enemyPairs[pairKey("catholic","preacher")]=true;
            M.enemyPairs[pairKey("republic","carozza")]=true;
            M.enemyPairs[pairKey("republic","underworld")]=true;
            M.relationsInitialized=true;
        }
        if(typeof M.civilWarUnlocked!=="boolean")M.civilWarUnlocked=false;
        if(!Object.prototype.hasOwnProperty.call(M,"firstMasterFaction"))M.firstMasterFaction=null;
        if(!Object.prototype.hasOwnProperty.call(M,"firstMasterPending"))M.firstMasterPending=false;
        if(!Object.prototype.hasOwnProperty.call(M,"religionLock"))M.religionLock=null;
        if(M.owned.catholic===true)M.religionLock="catholic";
        if(M.owned.caliphate===true)M.religionLock="caliphate";
        return M;
    };

    setup.raanaMasterOwned=function(key){var M=setup.raanaEnsureMaster();return !!(M&&M.owned&&M.owned[key]===true);};
    setup.raanaMasterReligionLock=function(){var M=setup.raanaEnsureMaster();return M?M.religionLock:null;};
    setup.raanaMasterAreEnemies=function(a,b){var M=setup.raanaEnsureMaster();return !!(M&&M.enemyPairs&&M.enemyPairs[pairKey(a,b)]===true);};
    setup.raanaMasterSetEnemies=function(a,b,value){var M=setup.raanaEnsureMaster();if(!M)return false;M.enemyPairs[pairKey(a,b)]=!!value;return M.enemyPairs[pairKey(a,b)];};

    setup.raanaMasterAtWarWithMC=function(key){
        var M=setup.raanaEnsureMaster();if(!M)return false;
        return Object.keys(META).some(function(ownedKey){return ownedKey!==key&&M.owned[ownedKey]===true&&setup.raanaMasterAreEnemies(ownedKey,key);});
    };

    setup.raanaMasterOwnedPower=function(){
        var V=State.variables,M=setup.raanaEnsureMaster(),total=0;if(!V||!V.faction||!M)return 0;
        Object.keys(META).forEach(function(k){if(M.owned[k]===true){var f=V.faction[META[k].fac];if(f)total+=Math.max(0,num(f.power));}});
        return Math.round(total);
    };

    function loyaltyFor(key){var m=setup.raanaMasterMeta(key);if(!m||!m.loyalty||typeof setup.raanaLoyaltyGet!=="function")return null;return num(setup.raanaLoyaltyGet(m.loyalty));}
    function currentFaith(){var V=State.variables;return V&&V.mcrel?num(V.mcrel.faith):0;}
    function currentDevotion(){var V=State.variables;return V&&V.mcrel?num(V.mcrel.devotion):0;}
    function currentMcPower(){var V=State.variables;if(!V)return 0;if(Number.isFinite(Number(V.mcpower)))return num(V.mcpower);if(V.faction&&V.faction.mc)return num(V.faction.mc.power);return 0;}
    function currentSeraPower(){var V=State.variables;return V&&V.faction&&V.faction.warlord1?num(V.faction.warlord1.power):0;}

    function religiousConflictReason(key){
        var M=setup.raanaEnsureMaster(),m=setup.raanaMasterMeta(key);if(!M||!m)return "Invalid faction.";
        if(m.religious===true){
            var blocker=null;
            Object.keys(META).some(function(k){if(M.owned[k]===true&&k!==key&&setup.raanaMasterAreEnemies(k,key)){blocker=META[k].name;return true;}return false;});
            if(blocker)return blocker+" is already under your control and is an enemy of this religion.";
        }
        if(M.religionLock&&M.religionLock!==key&&setup.raanaMasterAreEnemies(M.religionLock,key))return "Your controlled religion is an enemy of this faction.";
        return null;
    }

    setup.raanaMasterSnapshot=function(key){
        var m=setup.raanaMasterMeta(key),f=setup.raanaMasterFaction(key),M=setup.raanaEnsureMaster();
        if(!m||!f||!M)return {valid:false,name:"Unknown",targetPower:0,mcPower:currentMcPower(),seraPower:currentSeraPower(),standing:0,loyalty:null,atWar:false,religious:false,faithOk:false,devotionOk:false};
        return {valid:true,key:key,name:m.name,targetPower:Math.max(0,num(f.power)),mcPower:Math.max(0,currentMcPower()),seraPower:Math.max(0,currentSeraPower()),standing:num(f.standing),loyalty:loyaltyFor(key),atWar:setup.raanaMasterAtWarWithMC(key),religious:m.religious===true,faithOk:m.religious!==true||currentFaith()===m.faith,devotionOk:m.religious!==true||currentDevotion()>=130,owned:M.owned[key]===true};
    };

    setup.raanaMasterEligibility=function(key,method){
        if(!setup.raanaModuleEnabledV16146("declare_master"))return {ok:false,reason:"Declare Master is disabled."};
        var m=setup.raanaMasterMeta(key),f=setup.raanaMasterFaction(key),M=setup.raanaEnsureMaster();
        if(!m||!f||!M)return {ok:false,reason:"Invalid faction."};
        if(M.owned[key]===true)return {ok:false,reason:"This faction is already under your control."};
        var conflict=religiousConflictReason(key);if(conflict)return {ok:false,reason:conflict};
        var mc=Math.max(0,currentMcPower()),pow=Math.max(0,num(f.power)),standing=num(f.standing),loyalty=loyaltyFor(key);

        if(method==="overwhelming"){
            if(m.religious===true)return {ok:false,reason:"Religious factions require Standing 150, Loyalty 200, the correct faith and Devotion 130."};
            if(mc<pow*10)return {ok:false,reason:"MC Power must be at least ten times the faction's Power."};
            return {ok:true,reason:"Available."};
        }

        if(m.republic===true)return {ok:false,reason:"The Republic has no Loyalty. It can only be subdued through overwhelming superiority."};
        if(m.religious===true){
            if(currentFaith()!==m.faith)return {ok:false,reason:"You must genuinely belong to this religion."};
            if(currentDevotion()<130)return {ok:false,reason:"Devotion 130 is required."};
        }
        if(standing<150)return {ok:false,reason:"Standing 150 is required."};
        if(loyalty===null||loyalty<200)return {ok:false,reason:"Loyalty 200 is required."};
        if(method==="force"){
            if(mc<=pow)return {ok:false,reason:"MC Power must be higher than the faction's Power."};
            return {ok:true,reason:"Available."};
        }
        if(method==="coup"){
            if(mc<pow*2)return {ok:false,reason:"MC Power must be at least twice the faction's Power."};
            return {ok:true,reason:"Available."};
        }
        return {ok:false,reason:"Unknown conquest method."};
    };

    setup.raanaMasterConquer=function(key,method){
        var V=State.variables,M=setup.raanaEnsureMaster(),m=setup.raanaMasterMeta(key),f=setup.raanaMasterFaction(key),elig=setup.raanaMasterEligibility(key,method);
        if(!elig.ok)return {ok:false,reason:elig.reason};
        if(!V||!M||!m||!f||!V.faction||!V.faction.warlord1)return {ok:false,reason:"Faction data is unavailable."};
        var sera=V.faction.warlord1,targetBefore=clampPower(f.power),seraBefore=clampPower(sera.power),targetAfter=targetBefore,seraAfter=seraBefore;
        if(method==="force"){
            targetAfter=clampPower(targetBefore*0.5);
            seraAfter=clampPower(seraBefore*0.75);
        }else if(method==="coup"){
            seraAfter=clampPower(seraBefore*0.75);
        }else if(method==="overwhelming"){
            seraAfter=clampPower(seraBefore*0.5);
        }
        f.power=targetAfter;sera.power=seraAfter;
        M.owned[key]=true;
        if(m.loyalty&&typeof setup.raanaLoyaltyGet==="function")M.loyaltyFloor[m.loyalty]=num(setup.raanaLoyaltyGet(m.loyalty));
        if(m.religious===true)M.religionLock=key;
        var first=false;
        if(M.civilWarUnlocked!==true){M.civilWarUnlocked=true;M.firstMasterFaction=key;M.firstMasterPending=true;first=true;}
        var labels={force:"Conquest by force",coup:"Coup",overwhelming:"Overwhelming superiority"};
        return {ok:true,key:key,method:method,methodLabel:labels[method]||method,targetBefore:targetBefore,targetAfter:targetAfter,seraBefore:seraBefore,seraAfter:seraAfter,firstMaster:first};
    };

    setup.raanaMasterSchedule=function(key,method){
        var M=setup.raanaEnsureMaster(),elig=setup.raanaMasterEligibility(key,method),m=setup.raanaMasterMeta(key);
        if(!M||!m)return {ok:false,reason:"Invalid faction."};
        if(M.pendingMaster)return {ok:false,reason:"Another takeover is already scheduled for tonight."};
        if(!elig.ok)return {ok:false,reason:elig.reason};
        M.pendingMaster={key:String(key),method:String(method),scheduledDay:Math.floor(num(State.variables.days))};
        var labels={force:"Conquest by force",coup:"Coup",overwhelming:"Overwhelming superiority"};
        return {ok:true,pending:true,key:String(key),method:String(method),methodLabel:labels[method]||method};
    };
    setup.raanaMasterResolvePending=function(){
        var M=setup.raanaEnsureMaster();if(!M||!M.pendingMaster)return null;
        var p=M.pendingMaster;M.pendingMaster=null;
        return setup.raanaMasterConquer(p.key,p.method);
    };

    /* Conquered-faction Loyalty becomes monotonic: it may rise, never fall. */
    if(typeof setup.raanaLoyaltyChange==="function"&&setup.raanaLoyaltyChange._raanaMasterWrapped!==true){
        var oldLoyaltyChange=setup.raanaLoyaltyChange;
        var wrapped=function(key,delta){
            var M=setup.raanaEnsureMaster();
            if(!M||M.owned[key]!==true)return oldLoyaltyChange(key,delta);
            var before=typeof setup.raanaLoyaltyGet==="function"?num(setup.raanaLoyaltyGet(key)):0;
            if(!Number.isFinite(Number(M.loyaltyFloor[key])))M.loyaltyFloor[key]=before;
            var result=num(oldLoyaltyChange(key,delta));
            if(num(delta)>0){M.loyaltyFloor[key]=Math.max(num(M.loyaltyFloor[key]),result);return result;}
            if(result<num(M.loyaltyFloor[key])){var V=State.variables;if(V&&V.raanaLoyalty)V.raanaLoyalty[key]=num(M.loyaltyFloor[key]);return num(M.loyaltyFloor[key]);}
            return result;
        };
        wrapped._raanaMasterWrapped=true;
        setup.raanaLoyaltyChange=wrapped;
    }

    setup.raanaEnsureMaster();
}());

/* RAANA DIPLOMACY WARS V15.8 */
(function () {
    "use strict";
    function num(v){var n=Number(v);return Number.isFinite(n)?n:0;}
    function clampPower(v){return Math.max(0,Math.round(num(v)));}
    function pairKey(a,b){a=String(a||"");b=String(b||"");return a<b?a+"|"+b:b+"|"+a;}
    function otherFromPair(pair,actor){var p=String(pair||"").split("|");if(p.length!==2)return null;if(p[0]===actor)return p[1];if(p[1]===actor)return p[0];return null;}

    var INITIAL_POWER={
        aesir:150,
        kymanto:350,
        cyker:900,
        preacher:42,
        underworld:2200,
        republic:22000,
        catholic:149,
        whitehaven:1500,
        carozza:347,
        caliphate:400
    };
    var INITIAL_WARS=[
        ["kymanto","cyker"],
        ["aesir","underworld"],
        ["catholic","preacher"],
        ["republic","carozza"],
        ["republic","underworld"]
    ];
    var CHILD_TARGET={skyguard:"republic"};

    function meta(key){return typeof setup.raanaMasterMeta==="function"?setup.raanaMasterMeta(key):null;}
    function faction(key){return typeof setup.raanaMasterFaction==="function"?setup.raanaMasterFaction(key):null;}
    function master(){return typeof setup.raanaEnsureMaster==="function"?setup.raanaEnsureMaster():null;}
    function ownedPower(){return typeof setup.raanaMasterOwnedPower==="function"?num(setup.raanaMasterOwnedPower()):0;}
    function currentMcTotal(){var V=State.variables;if(!V)return 0;if(Number.isFinite(Number(V.mcpower)))return Math.max(0,num(V.mcpower));if(V.faction&&V.faction.mc)return Math.max(0,num(V.faction.mc.power));return 0;}
    function intrinsicMcPower(){return Math.max(0,currentMcTotal()-ownedPower());}
    function isOwned(key){return typeof setup.raanaMasterOwned==="function"&&setup.raanaMasterOwned(key)===true;}
    function isControlled(actor){return actor==="mc"||isOwned(actor);}
    function validFactionKey(key){return !!meta(key);}
    function rawSetWar(M,a,b,value){if(!M||a===b)return false;var pk=pairKey(a,b);if(value)M.wars[pk]=true;else delete M.wars[pk];return !!M.wars[pk];}
    function allFactionKeys(){var keys=[];Object.keys(INITIAL_POWER).forEach(function(k){if(meta(k))keys.push(k);});return keys;}

    setup.raanaEnsureWar=function(){
        var V=State.variables,M=master();if(!V||!M)return null;
        if(!M.wars||typeof M.wars!=="object")M.wars={};
        if(!M.standingCeiling||typeof M.standingCeiling!=="object")M.standingCeiling={};
        if(!Number.isFinite(Number(M.mcPowerDamage)))M.mcPowerDamage=0;
        M.mcPowerDamage=Math.max(0,Math.round(num(M.mcPowerDamage)));
        if(!Number.isFinite(Number(M.warEventSerial)))M.warEventSerial=0;
        if(!Object.prototype.hasOwnProperty.call(M,"lastWarTickDay"))M.lastWarTickDay=null;
        if(!Object.prototype.hasOwnProperty.call(M,"lastWarEvent"))M.lastWarEvent=null;
        if(!Object.prototype.hasOwnProperty.call(M,"lastWarSeenId"))M.lastWarSeenId=0;
        if(!Object.prototype.hasOwnProperty.call(M,"mcWarBasePower"))M.mcWarBasePower=null;
        if(M.warRelationsInitialized!==true){
            INITIAL_WARS.forEach(function(p){rawSetWar(M,p[0],p[1],true);});
            if(M.enemyPairs&&typeof M.enemyPairs==="object")Object.keys(M.enemyPairs).forEach(function(pk){if(M.enemyPairs[pk]===true){var p=pk.split("|");if(p.length===2&&validFactionKey(p[0])&&validFactionKey(p[1]))rawSetWar(M,p[0],p[1],true);}});
            M.warRelationsInitialized=true;
        }
        return M;
    };

    setup.raanaWarUnlocked=function(){var M=setup.raanaEnsureWar();return !!(M&&M.civilWarUnlocked===true);};
    setup.raanaWarActorControllable=function(actor){setup.raanaEnsureWar();return isControlled(String(actor||""));};
    setup.raanaWarIsAtWar=function(a,b){var M=setup.raanaEnsureWar();if(!M||a===b)return false;return M.wars[pairKey(a,b)]===true;};
    setup.raanaWarSetRaw=function(a,b,value){var M=setup.raanaEnsureWar();return rawSetWar(M,String(a||""),String(b||""),!!value);};

    setup.raanaWarActorPower=function(key){
        key=String(key||"");
        if(key==="mc")return intrinsicMcPower();
        var f=faction(key);return f?Math.max(0,num(f.power)):0;
    };
    setup.raanaWarActorBasePower=function(key){
        var M=setup.raanaEnsureWar();key=String(key||"");
        if(key==="mc"){
            var b=M&&Number.isFinite(Number(M.mcWarBasePower))?num(M.mcWarBasePower):0;
            return Math.max(1,b||intrinsicMcPower()||1);
        }
        return Math.max(1,num(INITIAL_POWER[key])||setup.raanaWarActorPower(key)||1);
    };
    setup.raanaWarMCPowerDamage=function(){var M=setup.raanaEnsureWar();return M?Math.max(0,num(M.mcPowerDamage)):0;};

    setup.raanaWarActorName=function(key){
        key=String(key||"");var V=State.variables;
        if(key==="mc")return "House "+(V&&V.pcLastName?V.pcLastName:"MC");
        var m=meta(key);return m?m.name:key;
    };
    setup.raanaWarActorInfo=function(key){return {key:key,name:setup.raanaWarActorName(key),power:setup.raanaWarActorPower(key),basePower:setup.raanaWarActorBasePower(key)};};

    setup.raanaWarControllableActors=function(){
        var M=setup.raanaEnsureWar(),arr=[setup.raanaWarActorInfo("mc")];if(!M)return arr;
        allFactionKeys().forEach(function(k){if(M.owned[k]===true)arr.push(setup.raanaWarActorInfo(k));});
        return arr;
    };
    setup.raanaWarWarsForActor=function(actor){
        var M=setup.raanaEnsureWar(),out=[];if(!M)return out;actor=String(actor||"");
        Object.keys(M.wars).forEach(function(pk){if(M.wars[pk]!==true)return;var other=otherFromPair(pk,actor);if(other!==null)out.push({key:other,name:setup.raanaWarActorName(other),power:setup.raanaWarActorPower(other)});});
        out.sort(function(a,b){return a.name.localeCompare(b.name);});return out;
    };
    setup.raanaWarTargetList=function(actor){
        var M=setup.raanaEnsureWar(),out=[];if(!M)return out;actor=String(actor||"");
        allFactionKeys().forEach(function(k){
            if(k===actor||M.owned[k]===true)return;
            var f=faction(k);if(!f)return;
            out.push({key:k,name:setup.raanaWarActorName(k),power:Math.max(0,num(f.power)),war:setup.raanaWarIsAtWar(actor,k)});
        });
        out.sort(function(a,b){return a.name.localeCompare(b.name);});return out;
    };

    setup.raanaWarDeclareCost=function(actor,target){
        actor=String(actor||"");target=String(target||"");
        if(target==="republic"){
            var V=State.variables;
            return V?Math.max(0,num(V.credit)):0;
        }
        return actor==="republic"&&(target==="underworld"||target==="carozza")?0:15000;
    };
    setup.raanaWarDeclareLabel=function(actor,target){
        actor=String(actor||"");target=String(target||"");
        if(target==="republic")return "DECLARE WAR (ALL Influence; requires MC Power 15,000)";
        var c=setup.raanaWarDeclareCost(actor,target);
        return c===0?"DECLARE WAR (free)":"DECLARE WAR (-15,000 Influence)";
    };

    function loyaltyKey(key){var m=meta(key);return m&&m.loyalty?m.loyalty:null;}
    function forceLoyaltyZero(key){
        if(!setup.raanaFactionLoyaltyEnabledV16160())return;
        var V=State.variables,lk=loyaltyKey(key);if(!lk||!V)return;
        if(typeof setup.raanaEnsureLoyalty==="function")setup.raanaEnsureLoyalty();
        if(V.raanaLoyalty&&Object.prototype.hasOwnProperty.call(V.raanaLoyalty,lk))V.raanaLoyalty[lk]=0;
    }

    setup.raanaWarAtWarWithDomain=function(key){
        if(!setup.raanaExpandedEnabledV1677("wars"))return false;
        var M=setup.raanaEnsureWar();if(!M||M.owned[key]===true)return false;
        if(setup.raanaWarIsAtWar("mc",key))return true;
        return allFactionKeys().some(function(k){return M.owned[k]===true&&setup.raanaWarIsAtWar(k,key);});
    };
    setup.raanaMasterAtWarWithMC=function(key){return setup.raanaWarAtWarWithDomain(key);};

    setup.raanaWarEnforceDomainRestrictions=function(){
        if(!setup.raanaExpandedEnabledV1677("wars"))return false;
        var V=State.variables,M=setup.raanaEnsureWar();if(!V||!M||!V.faction)return false;
        allFactionKeys().forEach(function(k){
            var f=faction(k);if(!f)return;
            if(M.owned[k]===true){delete M.standingCeiling[k];return;}
            if(setup.raanaWarAtWarWithDomain(k)){
                forceLoyaltyZero(k);
                var cur=num(f.standing);
                if(!Number.isFinite(Number(M.standingCeiling[k])))M.standingCeiling[k]=cur;
                var ceil=num(M.standingCeiling[k]);
                if(cur>ceil)f.standing=ceil;
                else if(cur<ceil)M.standingCeiling[k]=cur;
            }else delete M.standingCeiling[k];
        });
        return true;
    };
    setup.raanaWarBlocksFactionBenefits=function(key){return setup.raanaWarAtWarWithDomain(String(key||""));};
    setup.raanaWarChildTarget=function(id){id=String(id||"");return Object.prototype.hasOwnProperty.call(CHILD_TARGET,id)?CHILD_TARGET[id]:id;};
    setup.raanaWarCanSendChild=function(id){var k=setup.raanaWarChildTarget(id);return validFactionKey(k)?!setup.raanaWarAtWarWithDomain(k):true;};

    setup.raanaWarDeclare=function(actor,target){
        if (!setup.raanaExpandedEnabledV1677('wars')) return {ok:false,reason:"House Wars are disabled in House Wars options."};
        var V=State.variables,M=setup.raanaEnsureWar();actor=String(actor||"");target=String(target||"");
        if(!V||!M)return {ok:false,reason:"Diplomacy data is unavailable."};
        if(M.civilWarUnlocked!==true)return {ok:false,reason:"Political instability has not been unlocked yet."};
        if(!isControlled(actor))return {ok:false,reason:"You do not control the acting House."};
        if(!validFactionKey(target)||M.owned[target]===true)return {ok:false,reason:"That target is not an external faction."};
        if(actor===target)return {ok:false,reason:"A House cannot declare war on itself."};
        if(setup.raanaWarIsAtWar(actor,target))return {ok:false,reason:"These Houses are already at war."};
        if(target==="republic"){
            var mcPow=0;
            if(Number.isFinite(Number(V.mcpower)))mcPow=Math.max(0,num(V.mcpower));
            else if(V.faction&&V.faction.mc)mcPow=Math.max(0,num(V.faction.mc.power));
            if(mcPow<15000)return {ok:false,reason:"Declaring war on the Republic requires MC Power 15,000."};
            var allInfluence=Math.max(0,num(V.credit));
            V.credit=0;
            rawSetWar(M,actor,target,true);
            forceLoyaltyZero(target);
            setup.raanaWarEnforceDomainRestrictions();
            return {ok:true,message:setup.raanaWarActorName(actor)+" declared war on "+setup.raanaWarActorName(target)+". All MC Influence was consumed.",cost:allInfluence};
        }
        var cost=setup.raanaWarDeclareCost(actor,target);
        if(num(V.credit)<cost)return {ok:false,reason:"Not enough Influence."};
        V.credit=Math.max(0,num(V.credit)-cost);
        rawSetWar(M,actor,target,true);
        forceLoyaltyZero(target);
        setup.raanaWarEnforceDomainRestrictions();
        return {ok:true,message:setup.raanaWarActorName(actor)+" declared war on "+setup.raanaWarActorName(target)+".",cost:cost};
    };
    setup.raanaWarMakePeace=function(actor,target){
        if (!setup.raanaExpandedEnabledV1677('wars')) return {ok:false,reason:"House Wars are disabled in House Wars options."};
        var V=State.variables,M=setup.raanaEnsureWar();actor=String(actor||"");target=String(target||"");
        if(!V||!M)return {ok:false,reason:"Diplomacy data is unavailable."};
        if(!isControlled(actor))return {ok:false,reason:"You do not control the acting House."};
        if(!setup.raanaWarIsAtWar(actor,target))return {ok:false,reason:"These Houses are not at war."};
        if(num(V.credit)<15000)return {ok:false,reason:"Not enough Influence."};
        V.credit=Math.max(0,num(V.credit)-15000);
        rawSetWar(M,actor,target,false);
        setup.raanaWarEnforceDomainRestrictions();
        return {ok:true,message:setup.raanaWarActorName(actor)+" made peace with "+setup.raanaWarActorName(target)+".",cost:15000};
    };

    function damageBand(power){
        power=Math.max(0,num(power));
        if(power<=500)return [10,20];
        if(power<=1000)return [20,40];
        if(power<=2000)return [40,60];
        if(power<=5000)return [60,80];
        if(power<=10000)return [80,100];
        if(power<=20000)return [100,120];
        if(power<=30000)return [120,150];
        return [150,180];
    }
    setup.raanaWarDamageBand=function(power){var b=damageBand(power);return {min:b[0],max:b[1]};};
    setup.raanaWarRollDamage=function(attacker,defenderPower){
        var band=damageBand(defenderPower),ap=setup.raanaWarActorPower(attacker),base=setup.raanaWarActorBasePower(attacker),ratio=base>0?ap/base:1,u=Math.random();
        /* Relative Power moves the raw roll toward the corresponding edge of the band.
           +40% vs base moves the roll 40% of the remaining distance toward max;
           -40% moves it 40% toward min. At double base the roll reaches max. */
        if(ratio>1){var up=Math.min(1,ratio-1);u=u+(1-u)*up;}
        else if(ratio<1){var down=Math.min(1,1-ratio);u=u*(1-down);}
        var dmg=Math.round(band[0]+u*(band[1]-band[0]));
        return {damage:Math.max(band[0],Math.min(band[1],dmg)),min:band[0],max:band[1],attackerPower:ap,attackerBase:base,ratio:ratio};
    };

    function applyPowerDamage(defender,damage){
        var M=setup.raanaEnsureWar(),before=setup.raanaWarActorPower(defender),actual=Math.min(before,Math.max(0,Math.round(num(damage)))),after=Math.max(0,before-actual);
        if(defender==="mc"){
            M.mcPowerDamage=Math.max(0,num(M.mcPowerDamage)+actual);
            var V=State.variables;
            if(V){
                if(Number.isFinite(Number(V.mcpower)))V.mcpower=Math.max(0,num(V.mcpower)-actual);
                if(V.faction&&V.faction.mc)V.faction.mc.power=Math.max(0,num(V.faction.mc.power)-actual);
            }
        }
        else {var f=faction(defender);if(f)f.power=clampPower(num(f.power)-actual);}
        return {before:before,after:after,damage:actual};
    }
    function shuffledDirections(){
        var M=setup.raanaEnsureWar(),arr=[];if(!M)return arr;
        Object.keys(M.wars).forEach(function(pk){
            if(M.wars[pk]!==true)return;var p=pk.split("|");if(p.length!==2)return;
            if((p[0]!=="mc"&&!validFactionKey(p[0]))||(p[1]!=="mc"&&!validFactionKey(p[1])))return;
            if(p[0]!=="mc"&&p[1]!=="mc"&&isOwned(p[0])&&isOwned(p[1]))return;
            arr.push([p[0],p[1]]);arr.push([p[1],p[0]]);
        });
        for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=arr[i];arr[i]=arr[j];arr[j]=t;}
        return arr;
    }

    /* Nightly core hook. The actual House-war event roll is deferred until
       after the vanilla Political Event roll has been evaluated. */
    setup.raanaWarDailyTick=function(){
        if (!setup.raanaExpandedEnabledV1677('wars')) return null;
        var V=State.variables,M=setup.raanaEnsureWar();if(!V||!M||M.civilWarUnlocked!==true)return null;
        setup.raanaWarEnforceDomainRestrictions();
        return null;
    };

    setup.raanaWarTryDailyEvent=function(){
        if (!setup.raanaExpandedEnabledV1677('wars')) {var paused=setup.raanaEnsureWar(),d=Number(State.variables.days);if(paused&&Number.isFinite(d))paused.lastWarTickDay=Math.max(Number(paused.lastWarTickDay)||0,Math.floor(d));return null;}
        var V=State.variables,M=setup.raanaEnsureWar();if(!V||!M||M.civilWarUnlocked!==true)return null;
        var day=Math.floor(num(V.days));
        if(Number.isFinite(Number(M.lastWarTickDay))&&num(M.lastWarTickDay)>=day)return null;
        M.lastWarTickDay=day;
        setup.raanaWarEnforceDomainRestrictions();
        var dirs=shuffledDirections();
        for(var i=0;i<dirs.length;i++){
            var attacker=dirs[i][0],defender=dirs[i][1],ap=setup.raanaWarActorPower(attacker),dp=setup.raanaWarActorPower(defender);
            if(ap<=0||dp<=0)continue;
            if(Math.random()>=0.10)continue;
            var roll=setup.raanaWarRollDamage(attacker,dp),hit=applyPowerDamage(defender,roll.damage);
            if(hit.damage<=0)continue;
            M.warEventSerial=Math.floor(num(M.warEventSerial))+1;
            M.lastWarEvent={
                id:M.warEventSerial,day:day,attacker:attacker,defender:defender,
                attackerName:setup.raanaWarActorName(attacker),defenderName:setup.raanaWarActorName(defender),
                attackerPower:Math.round(roll.attackerPower),attackerBase:Math.round(roll.attackerBase),relativePercent:Math.round(roll.ratio*100),
                damage:hit.damage,before:Math.round(hit.before),after:Math.round(hit.after),bandMin:roll.min,bandMax:roll.max
            };
            setup.raanaWarEnforceDomainRestrictions();
            return M.lastWarEvent;
        }
        return null;
    };
    setup.raanaWarLastEvent=function(){var M=setup.raanaEnsureWar();return M&&M.lastWarEvent?M.lastWarEvent:null;};
    setup.raanaWarHasUnseenReport=function(){var M=setup.raanaEnsureWar();return !!(M&&M.lastWarEvent&&num(M.lastWarEvent.id)>num(M.lastWarSeenId));};
    setup.raanaWarMarkReportSeen=function(){var M=setup.raanaEnsureWar();if(M&&M.lastWarEvent)M.lastWarSeenId=num(M.lastWarEvent.id);return true;};

    if(typeof setup.raanaMasterConquer==="function"&&setup.raanaMasterConquer._raanaWarWrapped!==true){
        var oldConquer=setup.raanaMasterConquer;
        var conquerWrapped=function(key,method){
            var M0=setup.raanaEnsureWar(),mcBaseBefore=intrinsicMcPower(),mcWarsBefore=setup.raanaWarWarsForActor("mc").map(function(x){return x.key;}),res=oldConquer(key,method);
            if(!res||res.ok!==true)return res;
            var M=setup.raanaEnsureWar();
            if(res.firstMaster===true&&(M.mcWarBasePower===null||M.mcWarBasePower===undefined||!Number.isFinite(Number(M.mcWarBasePower))))M.mcWarBasePower=Math.max(1,mcBaseBefore||1);
            /* Annexation peace reset: the newly controlled House drops all wars it had while autonomous. */
            rawSetWar(M,"mc",key,false);
            allFactionKeys().forEach(function(k){if(k!==key)rawSetWar(M,key,k,false);});
            /* After the reset, it inherits only the wars already being fought by the MC domain. */
            mcWarsBefore.forEach(function(target){if(target!==key&&M.owned[target]!==true)rawSetWar(M,key,target,true);});
            setup.raanaWarEnforceDomainRestrictions();
            return res;
        };
        conquerWrapped._raanaWarWrapped=true;
        setup.raanaMasterConquer=conquerWrapped;
    }

    if(typeof setup.raanaApplyChildSendoff==="function"&&setup.raanaApplyChildSendoff._raanaWarWrapped!==true){
        var oldSendoff=setup.raanaApplyChildSendoff;
        var sendoffWrapped=function(child,id){if(!setup.raanaWarCanSendChild(id))throw new Error("Cannot send a child to a faction currently at war with your domain");return oldSendoff(child,id);};
        sendoffWrapped._raanaWarWrapped=true;
        setup.raanaApplyChildSendoff=sendoffWrapped;
    }

    if(typeof jQuery==="function"&&setup._raanaWarPassageHook!==true){
        setup._raanaWarPassageHook=true;
        jQuery(document).on(":passagedisplay",function(){if(typeof setup.raanaWarEnforceDomainRestrictions==="function")setup.raanaWarEnforceDomainRestrictions();});
    }

    setup.raanaEnsureWar();
}());



/* RAANA POLITICAL GLOBAL EVENTS V15.9 */
(function () {
    "use strict";
    function num(v){var n=Number(v);return Number.isFinite(n)?n:0;}
    function master(){return typeof setup.raanaEnsureMaster==="function"?setup.raanaEnsureMaster():null;}

    var MASTER_IMAGES={
        whitehaven:"Mods/HouseWars/Master.Aca.png",
        aesir:"Mods/HouseWars/Master.Aes.png",
        caliphate:"Mods/HouseWars/Master.Cali.png",
        carozza:"Mods/HouseWars/Master.Car.png",
        catholic:"Mods/HouseWars/Master.cat.png",
        cyker:"Mods/HouseWars/Master.Cyk.png",
        kymanto:"Mods/HouseWars/Master.Kya.png",
        preacher:"Mods/HouseWars/Master.preach.png",
        underworld:"Mods/HouseWars/Master.Under.png",
        republic:null
    };
    var FIGHT_IMAGE="Mods/HouseWars/Fight.png";
    var HOUSE_ATTACK_IMAGE="Mods/HouseWars/House_attack.png";

    function ensure(){
        var V=State.variables,M=master();if(!V||!M)return null;
        if(!Array.isArray(M.globalEventQueue))M.globalEventQueue=[];
        /* V15.31: this queue used to grow forever when Political Events was not
           opened. Keep a small bounded backlog instead of cloning an unbounded
           event history into every SugarCube state snapshot. */
        M.globalEventQueue=M.globalEventQueue.filter(function(ev){return !!ev;});
        if(M.globalEventQueue.length>12)M.globalEventQueue=M.globalEventQueue.slice(-12);
        if(!Object.prototype.hasOwnProperty.call(M,"globalEventActive"))M.globalEventActive=null;
        if(!Object.prototype.hasOwnProperty.call(M,"globalEventDeferredPollroll"))M.globalEventDeferredPollroll=null;
        if(!Number.isFinite(Number(M.globalEventSerial)))M.globalEventSerial=0;
        return M;
    }
    function codeFor(ev){
        if(!ev)return null;
        if(ev.type==="master")return -901;
        if(ev.type==="war")return -902;
        if(ev.type==="house_attack")return -903;
        return -909;
    }
    function push(ev){
        var V=State.variables,M=ensure();if(!V||!M||!ev)return null;
        M.globalEventSerial=Math.floor(num(M.globalEventSerial))+1;
        ev.id=M.globalEventSerial;
        ev.createdDay=Math.floor(num(V.days));
        /* ensure() already pruned stale days; retain multiple same-day reports. */
        M.globalEventQueue.push(ev);
        return ev;
    }

    setup.raanaGlobalEventImageForMaster=function(key){
        key=String(key||"");
        return Object.prototype.hasOwnProperty.call(MASTER_IMAGES,key)?MASTER_IMAGES[key]:null;
    };
    setup.raanaGlobalEventFightImage=function(){return FIGHT_IMAGE;};
    setup.raanaGlobalEventHouseAttackImage=function(){return HOUSE_ATTACK_IMAGE;};

    setup.raanaGlobalEventPushMaster=function(result){
        if(!result||result.ok!==true)return null;
        var key=String(result.key||""),meta=typeof setup.raanaMasterMeta==="function"?setup.raanaMasterMeta(key):null,M=ensure();
        var ev=push({
            type:"master",key:key,name:meta&&meta.name?meta.name:key,
            image:setup.raanaGlobalEventImageForMaster(key),method:String(result.method||""),methodLabel:String(result.methodLabel||result.method||""),
            targetBefore:Math.round(num(result.targetBefore)),targetAfter:Math.round(num(result.targetAfter)),
            seraBefore:Math.round(num(result.seraBefore)),seraAfter:Math.round(num(result.seraAfter)),
            houseName:(State.variables&&State.variables.pcLastName)?("House "+String(State.variables.pcLastName)):"Your House",
            firstMaster:result.firstMaster===true
        });
        if(M&&result.firstMaster===true)M.firstMasterPending=false;
        return ev;
    };

    setup.raanaGlobalEventPushWar=function(report){
        if(!report)return null;
        return push({
            type:"war",warId:Math.floor(num(report.id)),day:Math.floor(num(report.day)),
            attacker:String(report.attacker||""),defender:String(report.defender||""),
            attackerName:String(report.attackerName||report.attacker||"Unknown"),defenderName:String(report.defenderName||report.defender||"Unknown"),
            image:FIGHT_IMAGE,damage:Math.round(num(report.damage)),before:Math.round(num(report.before)),after:Math.round(num(report.after)),
            attackerPower:Math.round(num(report.attackerPower)),attackerBase:Math.round(num(report.attackerBase)),relativePercent:Math.round(num(report.relativePercent))
        });
    };

    /* Reserved producer for the future low-Loyalty faction raid system. */
    setup.raanaGlobalEventPushHouseAttack=function(report){
        report=report||{};
        return push({
            type:"house_attack",image:HOUSE_ATTACK_IMAGE,
            attackerName:String(report.attackerName||report.attacker||"An enemy faction"),
            damage:Math.round(num(report.damage)),before:Math.round(num(report.before)),after:Math.round(num(report.after)),
            text:String(report.text||"")
        });
    };

    setup.raanaGlobalEventHasActive=function(){var M=ensure();return !!(M&&M.globalEventActive);};
    setup.raanaGlobalEventActive=function(){var M=ensure();return M&&M.globalEventActive?M.globalEventActive:null;};

    setup.raanaGlobalEventPrepare=function(){
        var V=State.variables,M=ensure();if(!V||!M)return null;
        if(!M.globalEventActive){
            if(M.globalEventQueue.length<1)return null;
            if(M.globalEventDeferredPollroll===null||M.globalEventDeferredPollroll===undefined){
                M.globalEventDeferredPollroll=Number.isFinite(Number(V.pollroll))?num(V.pollroll):null;
            }
            M.globalEventActive=M.globalEventQueue.shift();
        }

        /* V15.29: discard stale/unknown event objects instead of producing -909,
           which has no EventStories renderer and leaves the Political Events box blank. */
        var c=codeFor(M.globalEventActive);
        if(c!==-901&&c!==-902&&c!==-903){
            M.globalEventActive=null;
            V.pollroll=199;
            return null;
        }

        V.pollroll=c;
        if(M.globalEventActive&&M.globalEventActive.type==="war"&&Number.isFinite(Number(M.globalEventActive.warId))){
            M.lastWarSeenId=Math.max(num(M.lastWarSeenId),num(M.globalEventActive.warId));
        }
        return M.globalEventActive;
    };

    /* RAANA ONE-SHOT GLOBAL EVENT V15.18 */
    setup.raanaGlobalEventConsumeDisplayed=function(){
        /* V15.27 compatibility no-op.
           Rendering/re-rendering EventStories must not consume the Global Event.
           setup.raanaGlobalEventAdvance() clears it at the next day/political cycle. */
        var M=ensure();
        return !!(M&&M.globalEventActive);
    };
    setup.raanaGlobalEventAdvance=function(){
        var M=ensure();if(!M)return null;
        M.globalEventActive=null;
        var deferred=M.globalEventDeferredPollroll;
        M.globalEventDeferredPollroll=null;
        return Number.isFinite(Number(deferred))?num(deferred):null;
    };

    if(typeof setup.raanaMasterConquer==="function"&&setup.raanaMasterConquer._raanaGlobalEventWrapped!==true){
        var oldConquer=setup.raanaMasterConquer;
        var conquerWrapped=function(key,method){
            var res=oldConquer(key,method);
            if(res&&res.ok===true)setup.raanaGlobalEventPushMaster(res);
            return res;
        };
        conquerWrapped._raanaGlobalEventWrapped=true;
        setup.raanaMasterConquer=conquerWrapped;
    }

    if(typeof setup.raanaWarTryDailyEvent==="function"&&setup.raanaWarTryDailyEvent._raanaGlobalEventWrapped!==true){
        var oldWarTry=setup.raanaWarTryDailyEvent;
        var warTryWrapped=function(){
            var report=oldWarTry();
            if(report)setup.raanaGlobalEventPushWar(report);
            return report;
        };
        warTryWrapped._raanaGlobalEventWrapped=true;
        setup.raanaWarTryDailyEvent=warTryWrapped;
    }
})();




/* RAANA CIVIC POLITICS + FACTION ATTACKS V15.10 */
(function () {
    "use strict";
    function num(v){var n=Number(v);return Number.isFinite(n)?n:0;}
    function clamp(v,lo,hi){return Math.max(lo,Math.min(hi,v));}
    function randint(lo,hi){lo=Math.ceil(num(lo));hi=Math.floor(num(hi));if(hi<lo)hi=lo;return lo+Math.floor(Math.random()*(hi-lo+1));}

    var INITIAL_POWER={
        aesir:150,
        kymanto:350,
        cyker:900,
        preacher:42,
        underworld:2200,
        republic:22000,
        catholic:149,
        whitehaven:1500,
        carozza:347,
        caliphate:400,
        rebels:1200
    };
    var MC_NEUTRAL_POWER=5000;
    /* RAANA HOUSE POLITICS VANILLA BOUNDS V16.64 */
    var CITY_MIN=0;
    var CITY_MAX=100;

    var METRICS={
        control:{
            name:"Control",field:"control",
            positive:["republic","aesir","kymanto","cyker"],
            negative:["underworld","carozza","preacher"]
        },
        prosperity:{
            name:"Prosperity",field:"prosp",
            positive:["cyker","caliphate","republic","whitehaven"],
            negative:["underworld","carozza","kymanto","aesir"]
        },
        liberty:{
            name:"Liberty",field:"lib",
            positive:["rebels","whitehaven"],
            negative:["republic","kymanto","cyker","underworld","carozza","preacher","catholic","caliphate","aesir"]
        },
        corruption:{
            name:"Corruption",field:"corruption",
            positive:["kymanto","underworld","carozza","preacher"],
            negative:["catholic","caliphate","whitehaven"]
        }
    };
    var MAIN_FACTIONS=["aesir","kymanto","cyker","preacher","underworld","republic","catholic","whitehaven","carozza","caliphate"];
    var RAID_KEYS=["aesir","kymanto","cyker","preacher","catholic","whitehaven","carozza","caliphate"];

    function master(){return typeof setup.raanaEnsureMaster==="function"?setup.raanaEnsureMaster():null;}
    function meta(key){return typeof setup.raanaMasterMeta==="function"?setup.raanaMasterMeta(key):null;}
    function faction(key){
        var V=State.variables;
        if(!V||!V.faction)return null;
        if(key==="rebels")return V.faction.rebel||null;
        return typeof setup.raanaMasterFaction==="function"?setup.raanaMasterFaction(key):null;
    }
    function owned(key){return key!=="rebels"&&typeof setup.raanaMasterOwned==="function"&&setup.raanaMasterOwned(key)===true;}

    setup.raanaEnsurePolitics=function(){
        var V=State.variables,M=master();if(!V||!M)return null;
        if(!M.politics||typeof M.politics!=="object")M.politics={};
        Object.keys(METRICS).forEach(function(k){
            if(M.politics[k]!==1&&M.politics[k]!==-1)M.politics[k]=0;
        });
        if(!Object.prototype.hasOwnProperty.call(M,"politicsLastDay"))M.politicsLastDay=null;
        if(!Object.prototype.hasOwnProperty.call(M,"lastPoliticsReport"))M.lastPoliticsReport=null;
        if(!Object.prototype.hasOwnProperty.call(M,"factionAttackLastDay"))M.factionAttackLastDay=null;
        if(!Object.prototype.hasOwnProperty.call(M,"lastFactionAttack"))M.lastFactionAttack=null;
        if(!Object.prototype.hasOwnProperty.call(M,"pendingFactionAttack"))M.pendingFactionAttack=null;
        return M;
    };

    setup.raanaPoliticsMetricList=function(){
        return Object.keys(METRICS).map(function(k){return {key:k,name:METRICS[k].name};});
    };
    setup.raanaPoliticsSetPosition=function(metric,value){
        if (!setup.raanaModuleEnabledV16146('house_politics')) return false;
        var M=setup.raanaEnsurePolitics();metric=String(metric||"");value=num(value);
        if(!M||!Object.prototype.hasOwnProperty.call(METRICS,metric))return false;
        M.politics[metric]=value>0?1:-1;
        return true;
    };
    setup.raanaPoliticsGetPosition=function(metric){
        var M=setup.raanaEnsurePolitics();return M&&M.politics?num(M.politics[String(metric||"")]):0;
    };
    setup.raanaPoliticsMcPower=function(){
        var V=State.variables;if(!V)return 0;
        if(Number.isFinite(Number(V.mcpower)))return Math.max(0,num(V.mcpower));
        if(V.faction&&V.faction.mc)return Math.max(0,num(V.faction.mc.power));
        return 0;
    };
    setup.raanaPoliticsMcWeight=function(){return setup.raanaPoliticsMcPower()/MC_NEUTRAL_POWER;};

    setup.raanaPoliticsClampCity=function(){
        var V=State.variables;if(!V||!V.faction||!V.faction.ikaanos)return false;
        var I=V.faction.ikaanos;
        if(!Number.isFinite(Number(I.lib)))I.lib=30;
        Object.keys(METRICS).forEach(function(k){var f=METRICS[k].field;I[f]=Math.round(clamp(num(I[f]),CITY_MIN,CITY_MAX));});
        return true;
    };

    function relativePower(key){
        var base=Math.max(1,num(INITIAL_POWER[key]));
        var f=faction(key);if(!f)return 0;
        return Math.max(0,num(f.power))/base;
    }
    function sideAverage(keys){
        var sum=0,count=0;
        keys.forEach(function(key){
            if(owned(key))return;
            var f=faction(key);if(!f)return;
            sum+=relativePower(key);count++;
        });
        return {average:count>0?sum/count:0,count:count,sum:sum};
    }

    function politicsFactionName(key){
        if(key==="rebels")return "The Rebels";
        var m=meta(key);
        return m&&m.name?m.name:String(key||"");
    }

    setup.raanaPoliticsForces=function(metric){
        metric=String(metric||"");
        var cfg=METRICS[metric];
        if(!cfg)return null;

        function makeEntries(keys,side){
            var out=[];
            keys.forEach(function(key){
                var f=faction(key);
                if(!f)return;
                out.push({
                    key:key,
                    name:politicsFactionName(key),
                    side:side,
                    value:relativePower(key),
                    currentPower:Math.max(0,num(f.power)),
                    initialPower:Math.max(1,num(INITIAL_POWER[key])),
                    autonomous:owned(key)!==true
                });
            });
            return out;
        }

        var positive=makeEntries(cfg.positive,1);
        var negative=makeEntries(cfg.negative,-1);
        var posAverage=sideAverage(cfg.positive).average;
        var negAverage=sideAverage(cfg.negative).average;

        return {
            key:metric,
            name:cfg.name,
            positive:positive,
            negative:negative,
            positiveAverage:posAverage,
            negativeAverage:negAverage
        };
    };

    setup.raanaPoliticsSnapshot=function(metric){
        setup.raanaPoliticsClampCity();
        var V=State.variables,M=setup.raanaEnsurePolitics();metric=String(metric||"");
        var cfg=METRICS[metric];if(!V||!M||!cfg||!V.faction||!V.faction.ikaanos)return null;
        var pos=sideAverage(cfg.positive),neg=sideAverage(cfg.negative),house=num(M.politics[metric]),mcWeight=setup.raanaPoliticsMcWeight();
        var factionImbalance=pos.average-neg.average;
        var finalImbalance=factionImbalance+(house*mcWeight);
        var positiveChance=clamp(50+(50*finalImbalance/(1+Math.abs(finalImbalance))),0,100);
        return {
            key:metric,name:cfg.name,value:num(V.faction.ikaanos[cfg.field]),position:house,
            positiveAverage:pos.average,negativeAverage:neg.average,positiveCount:pos.count,negativeCount:neg.count,
            factionImbalance:factionImbalance,mcPower:setup.raanaPoliticsMcPower(),mcWeight:mcWeight,finalImbalance:finalImbalance,
            positiveChance:positiveChance,negativeChance:100-positiveChance
        };
    };

    setup.raanaPoliticsDailyTick=function(){
        if (!setup.raanaModuleEnabledV16146('house_politics')) {
            var offV=State.variables,offM=setup.raanaEnsurePolitics(),offDay=Number(offV&&offV.days);
            if(offM&&Number.isFinite(offDay)&&(!Number.isFinite(Number(offM.politicsLastDay))||Number(offM.politicsLastDay)<Math.floor(offDay)))offM.politicsLastDay=Math.floor(offDay);
            return null;
        }
        var V=State.variables,M=setup.raanaEnsurePolitics();if(!V||!M||!V.faction||!V.faction.ikaanos)return null;
        var day=Math.floor(num(V.days));
        if(Number.isFinite(Number(M.politicsLastDay))&&num(M.politicsLastDay)>=day)return M.lastPoliticsReport||null;
        M.politicsLastDay=day;
        setup.raanaPoliticsClampCity();
        var report={day:day,results:{}};
        Object.keys(METRICS).forEach(function(k){
            var cfg=METRICS[k],snap=setup.raanaPoliticsSnapshot(k),before=num(V.faction.ikaanos[cfg.field]);
            var roll=Math.random()*100,dir=roll<snap.positiveChance?1:-1;
            var after=Math.round(clamp(before+dir,CITY_MIN,CITY_MAX));
            V.faction.ikaanos[cfg.field]=after;
            report.results[k]={
                before:before,after:after,direction:dir,roll:roll,
                positiveChance:snap.positiveChance,negativeChance:snap.negativeChance,
                positiveAverage:snap.positiveAverage,negativeAverage:snap.negativeAverage,
                mcWeight:snap.mcWeight,position:snap.position,finalImbalance:snap.finalImbalance
            };
        });
        setup.raanaPoliticsClampCity();
        M.lastPoliticsReport=report;
        return report;
    };

    function wallDefence(){
        var V=State.variables,level=0;
        if(V&&V.mch&&V.mch.yardslot6)level=num(V.mch.yardslot6.level2);
        var d=0;if(level>=1)d+=5;if(level>=2)d+=10;if(level>=3)d+=10;
        return d;
    }
    setup.raanaFactionAttackDefence=function(){
        var V=State.variables,guards=V?Math.max(0,num(V.guardpool)):0,walls=wallDefence();
        return {guards:guards,walls:walls,total:guards+walls};
    };
    function loyaltyFor(key){
        var m=meta(key);if(!m||!m.loyalty||typeof setup.raanaLoyaltyGet!=="function")return null;
        return num(setup.raanaLoyaltyGet(m.loyalty));
    }
    setup.raanaFactionAttackEligible=function(){
        var arr=[];
        RAID_KEYS.forEach(function(key){
            if(owned(key))return;
            var loy=loyaltyFor(key);if(loy===null||loy>=50)return;
            var m=meta(key);arr.push({key:key,name:m&&m.name?m.name:key,loyalty:loy});
        });
        return arr;
    };
    function shuffled(arr){
        arr=arr.slice();
        for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=arr[i];arr[i]=arr[j];arr[j]=t;}
        return arr;
    }

    setup.raanaFactionAttackResolve=function(attacker){
        var V=State.variables,M=setup.raanaEnsurePolitics();if(!V||!M||!attacker)return null;
        var strength=randint(300,650),defence=setup.raanaFactionAttackDefence(),repelled=defence.total>=strength;
        var report={
            day:Math.floor(num(V.days)),attacker:String(attacker.key||""),attackerName:String(attacker.name||attacker.key||"Unknown faction"),
            loyalty:num(attacker.loyalty),raidStrength:strength,defence:defence,repelled:repelled,loot:null,
            cashBefore:Math.max(0,num(V.cash)),cashLost:0,cashAfter:Math.max(0,num(V.cash)),
            seraBefore:(V.faction&&V.faction.warlord1)?Math.max(0,num(V.faction.warlord1.power)):0,
            seraDamage:0,seraAfter:(V.faction&&V.faction.warlord1)?Math.max(0,num(V.faction.warlord1.power)):0,
            powerGap:Math.max(0,strength-defence.total)
        };
        if(repelled){
            if(typeof setup.raanaManhunterRaidVictoryLoot==="function")report.loot=setup.raanaManhunterRaidVictoryLoot(strength);
        }else{
            report.cashLost=Math.min(report.cashBefore,Math.round(report.cashBefore*0.20));
            V.cash=Math.max(0,report.cashBefore-report.cashLost);report.cashAfter=Math.max(0,num(V.cash));
            if(V.faction&&V.faction.warlord1){
                report.seraDamage=Math.min(report.seraBefore,report.powerGap);
                V.faction.warlord1.power=Math.max(0,report.seraBefore-report.seraDamage);
                report.seraAfter=Math.max(0,num(V.faction.warlord1.power));
            }
        }
        M.lastFactionAttack=report;
        if(typeof setup.raanaGlobalEventPushHouseAttack==="function"){
            var ev=setup.raanaGlobalEventPushHouseAttack({
                attackerName:report.attackerName,damage:report.seraDamage,before:report.seraBefore,after:report.seraAfter,
                text:report.attackerName+" launched a major attack against your House."
            });
            if(ev){
                ev.attacker=report.attacker;ev.loyalty=report.loyalty;ev.raidStrength=report.raidStrength;ev.defence=report.defence;
                ev.repelled=report.repelled;ev.loot=report.loot;ev.cashBefore=report.cashBefore;ev.cashLost=report.cashLost;ev.cashAfter=report.cashAfter;
                ev.seraBefore=report.seraBefore;ev.seraDamage=report.seraDamage;ev.seraAfter=report.seraAfter;ev.powerGap=report.powerGap;
            }
        }
        return report;
    };

    setup.raanaFactionAttackDailyTick=function(){
        var V=State.variables,M=setup.raanaEnsurePolitics();if(!V||!M||M.civilWarUnlocked!==true)return null;
        var day=Math.floor(num(V.days));
        if(Number.isFinite(Number(M.factionAttackLastDay))&&num(M.factionAttackLastDay)>=day)return M.pendingFactionAttack||null;
        M.factionAttackLastDay=day;
        M.pendingFactionAttack=null;
        var candidates=shuffled(setup.raanaFactionAttackEligible());
        for(var i=0;i<candidates.length;i++){
            if(Math.random()>=0.10)continue;
            M.pendingFactionAttack=candidates[i];
            return M.pendingFactionAttack;
        }
        return null;
    };

    setup.raanaFactionAttackPending=function(){
        var M=setup.raanaEnsurePolitics();return !!(M&&M.pendingFactionAttack);
    };
    setup.raanaFactionAttackResolvePending=function(){
        var M=setup.raanaEnsurePolitics();if(!M||!M.pendingFactionAttack)return null;
        var attacker=M.pendingFactionAttack;M.pendingFactionAttack=null;
        return setup.raanaFactionAttackResolve(attacker);
    };
    setup.raanaDailyPoliticsActive=function(){
        /* House Politics exists from game start. War/raid functions keep their own unlock guards. */
        return true;
    };

    /* One call from the existing V15.8 daily hook drives wars, civic politics and faction attacks. */
    if(typeof setup.raanaWarDailyTick==="function"&&setup.raanaWarDailyTick._raanaPoliticsRaidWrapped!==true){
        var oldDaily=setup.raanaWarDailyTick;
        var dailyWrapped=function(){
            var war=oldDaily();
            setup.raanaPoliticsDailyTick();
            setup.raanaFactionAttackDailyTick();
            if(typeof setup.raanaMasterResolvePending==="function")setup.raanaMasterResolvePending();
            return war;
        };
        dailyWrapped._raanaPoliticsRaidWrapped=true;
        setup.raanaWarDailyTick=dailyWrapped;
    }

    setup.raanaEnsurePolitics();
    setup.raanaPoliticsClampCity();
}());



/* RAANA MANHUNTER LOGIC V13.15 */
(function () {
    "use strict";

    function num(v) {
        var n = Number(v);
        return Number.isFinite(n) ? n : 0;
    }


    /* V13.41: count captives in one three-cell prison bank. */
    setup.raanaManhunterGroupCount = function (group) {
        var V = State.variables;
        setup.raanaManhunterNormalizeCells();
        group = num(group);
        var first = group === 2 ? 4 : 1;
        var last = first + 2;
        var total = 0;
        for (var cell = first; cell <= last; cell++) {
            if (!V.manout || cell > num(V.manout.cells)) continue;
            var slot = V.manout.taken && V.manout.taken["slot" + cell];
            if (!slot) continue;
            if (num(slot.state) === 1) total += 1;
            if (setup.raanaManhunterCellCapacity(cell) >= 2 && slot.bed2 && num(slot.bed2.state) === 1) total += 1;
        }
        return total;
    };

    /* V13.41: vanilla TakenSl has accepted one temporary slot. Remove only the
       matching captive from the saved Outpost state. A batch can commit up to six
       different vanilla slots during the same BusinessEngine session. */
    setup.raanaManhunterCommitBridge = function () {
        var V = State.variables;
        if (V.raanaMhBridgeActive !== true) return false;
        var vanillaSlot = num(V.takeslot);
        var map = V.raanaMhBridgeMap;
        var src = map && map[vanillaSlot];
        if (!src || src.committed === true) return false;

        var M = V.raanaMhSavedManout;
        if (!M || !M.taken) return false;
        var key = "slot" + num(src.cell);
        var slot = M.taken[key];
        if (!slot) return false;
        if (num(src.bed) === 2) {
            if (!slot.bed2) return false;
            slot.bed2 = {state:0};
        } else {
            slot.state = 0;
            delete slot.pending;
            delete slot.captureday;
            delete slot.id;
            delete slot.quality;
            delete slot.sex;
        }
        M.takensl = Math.max(0, num(M.takensl) - 1);
        src.committed = true;
        return true;
    };

    /* V13.41: load one bank of three Outpost cells into the six REAL vanilla captive
       slots, then enter the existing BusinessEngine. No intermediate Outpost captive
       page exists in this flow. Cells 1-3 and 4-6 are processed as separate batches. */
    setup.raanaManhunterBeginVanillaBatch = function (group) {
        var V = State.variables;
        setup.raanaManhunterNormalizeCells();
        group = num(group) === 2 ? 2 : 1;
        /* RAANA MANHUNTER SAFE STALE BRIDGE CLEANUP V13.57
           Never restore $manout from an old bridge snapshot here. A stale snapshot
           can predate newly captured Outpost prisoners and would silently erase them.
           Preserve the live Outpost register exactly; only restore the MC's vanilla
           captive registers and clear stale bridge bookkeeping before starting fresh. */
        if (V.raanaMhBridgeActive === true) {
            if (V.raanaMhSavedTakenUndefined === true) delete V.taken;
            else if (V.raanaMhSavedTaken !== undefined) V.taken = V.raanaMhSavedTaken;
            if (V.raanaMhSavedTakensl !== undefined) V.takensl = num(V.raanaMhSavedTakensl);
            if (V.raanaMhSavedWopos !== undefined) V.wopos = V.raanaMhSavedWopos;
            if (V.raanaMhSavedReturn !== undefined) V.return = V.raanaMhSavedReturn;
            else delete V.return;
            delete V.raanaMhBridgeActive;
            delete V.raanaMhBridgeCommitted;
            delete V.raanaMhSavedTakenUndefined;
            delete V.raanaMhSavedTaken;
            delete V.raanaMhSavedTakensl;
            delete V.raanaMhSavedWopos;
            delete V.raanaMhSavedManout;
            delete V.raanaMhSavedReturn;
            delete V.raanaMhBridgeSourceSlot;
            delete V.raanaMhBridgeSourceBed;
            delete V.raanaMhBridgeGrade;
            delete V.raanaMhBridgeSex;
            delete V.raanaMhBridgeMap;
            delete V.raanaMhBridgeGroup;
            delete V.takeslot;
            delete V.tookbody;
            delete V.newrandie;
            delete V.noclick;
        }
        if (setup.raanaManhunterGroupCount(group) < 1) return false;

        V.raanaMhSavedManout = JSON.parse(JSON.stringify(V.manout));
        V.raanaMhSavedTakenUndefined = (V.taken === undefined);
        if (V.taken !== undefined) V.raanaMhSavedTaken = JSON.parse(JSON.stringify(V.taken));
        V.raanaMhSavedTakensl = num(V.takensl);
        V.raanaMhSavedWopos = V.wopos;
        V.raanaMhSavedReturn = V.return;

        V.raanaMhBridgeActive = true;
        V.raanaMhBridgeGroup = group;
        V.raanaMhBridgeMap = {};

        var blank = function () {
            return {state:0,name:"Lovisa",age:18,will:50,comb:45,wear:5,body:1,id:1};
        };
        V.taken = {
            slot1:blank(), slot2:blank(), slot3:blank(), slot4:blank(), slot5:blank(), slot6:blank(),
            slot7:blank(), slot8:blank(), slot9:blank()
        };

        var first = group === 2 ? 4 : 1;
        var last = first + 2;
        var vanillaSlot = 1;
        var addEntry = function (entry, cell, bed) {
            if (!entry || num(entry.state) !== 1 || vanillaSlot > 6) return;
            var sex = num(entry.sex);
            var male = sex === 1;
            var bodies = male ? [6,7,8] : [1,2,3,4];
            var body = bodies[Math.floor(Math.random() * bodies.length)];
            var grade = num(entry.id || entry.quality);
            V.taken["slot" + vanillaSlot] = {
                state:1,
                name:male ? "Captured man" : "Captured girl",
                age:18 + Math.floor(Math.random() * 8),
                will:Math.floor(Math.random() * 81),
                comb:5 + Math.floor(Math.random() * 66),
                wear:Math.floor(Math.random() * 51),
                body:body,
                id:grade
            };
            V.raanaMhBridgeMap[vanillaSlot] = {cell:cell, bed:bed, committed:false};
            vanillaSlot += 1;
        };

        for (var cell = first; cell <= last; cell++) {
            if (cell > num(V.manout.cells)) continue;
            var slot = V.manout.taken["slot" + cell];
            if (!slot) continue;
            addEntry(slot, cell, 1);
            if (setup.raanaManhunterCellCapacity(cell) >= 2) addEntry(slot.bed2, cell, 2);
        }

        V.takensl = vanillaSlot - 1;
        V.wopos = 3;
        V.scaving = 57;
        V.pic = 87;
        V.return = "RaanaManhunterBridgeCancel";
        V.action = 0;
        V.action1 = false;
        V.event = 0;
        delete V.takeslot;
        delete V.tookbody;
        delete V.newrandie;
        delete V.noclick;
        return true;
    };

    /* V13.32.2: below 20 Health OR below 20 Stamina = off duty.
       Assignment remains, but the NPC does not participate until recovered. */
    setup.raanaManhunterFitForDuty = function (npc) {
        return !!npc && num(npc.health) >= 20 && num(npc.tempstamina) >= 20;
    };

    /* V15.31: several Outpost daily resolvers run in the same time tick.
       Cache only the NPC object list outside State.variables for that exact
       game-time stamp, so the list is built once instead of 4-6 times. */
    setup.raanaManhunterNpcList = function () {
        var V = State.variables;
        var root = (V.npc && typeof V.npc === "object") ? V.npc : {};
        var stamp = String(num(V.days)) + ":" + String(num(V.daycount));
        var c = setup._raanaMhNpcListCache;
        if (c && c.root === root && c.stamp === stamp) return c.list;
        var list = Object.keys(root).map(function (k) { return root[k]; }).filter(Boolean);
        setup._raanaMhNpcListCache = {root:root, stamp:stamp, list:list};
        return list;
    };


    setup.raanaManhunterTeacherMod = function (stat) {
        stat = num(stat);
        if (stat < 30) return -15;
        if (stat < 45) return -10;
        if (stat < 60) return -5;
        if (stat < 75) return 0;
        if (stat < 90) return 5;
        if (stat < 105) return 10;
        if (stat < 120) return 15;
        return 20;
    };

    setup.raanaManhunterDistanceMultiplier = function (distance) {
        distance = Math.max(0, num(distance));
        if (distance <= 0) return 0;
        if (distance <= 5) return distance * 0.02;
        if (distance <= 15) return 0.10 + (distance - 5) * 0.01;
        if (distance <= 30) return 0.20 + (distance - 15) * 0.02;
        if (distance < 50) return 0.50 + (distance - 30) * 0.025;
        return 1;
    };

    setup.raanaManhunterLearningChance = function (studentValue, leaderValue, roomBonus) {
        studentValue = num(studentValue);
        leaderValue = num(leaderValue);
        roomBonus = num(roomBonus);
        if (studentValue >= leaderValue) return 0;
        var raw = Math.max(0, 30 + setup.raanaManhunterTeacherMod(leaderValue) + roomBonus);
        return Math.min(100, raw * setup.raanaManhunterDistanceMultiplier(leaderValue - studentValue));
    };

    setup.raanaManhunterPersonalPower = function (npc) {
        if (!npc || num(npc.health) < 1) return 0;
        var p = 1;
        if (num(npc.ranged) >= 80 && num(npc.traitaggro) >= 25) p += 1;
        if (num(npc.melee) >= 80 && num(npc.traitaggro) >= 25) p += 1;
        if (num(npc.body) >= 8) p += 1;
        if (num(npc.body) >= 9) p += 2;
        if (num(npc.meleepower) >= 1) p += num(npc.meleepower);
        if (num(npc.rangedpower) >= 1) p += num(npc.rangedpower);
        if (num(npc.armorpower) >= 1) p += num(npc.armorpower);
        if (num(npc.rangedpower) >= 1 && num(npc.ranged) >= 100) p += 1;
        if (num(npc.meleepower) >= 1 && num(npc.melee) >= 100) p += 1;
        if (num(npc.rangedpower) >= 1 && num(npc.ranged) >= 130) p += 1;
        if (num(npc.meleepower) >= 1 && num(npc.melee) >= 130) p += 1;
        if (npc.meleeweapon === "spear" && num(npc.melee) >= 40) p += 2;
        if (num(npc.meleepower) <= 0 && num(npc.rangedpower) <= 0) p -= 1;
        if (num(npc.kind) <= 39) p += 1;
        if (num(npc.masterlove) <= 9 && p >= 2) p -= 1;
        if (num(npc.discipline) >= 60) p += 1;
        if (num(npc.traitwarrior) >= 80) p += 1;
        if (num(npc.traitbrawler) >= 80) p += 1;
        if (num(npc.traitpure) <= 24) p += 2;
        if (num(npc.age) <= 15) p -= 1;
        if ([23,25,27,29,34].indexOf(num(npc.girlid)) >= 0) p += 4;
        if (num(npc.health) <= 19 && num(npc.age) >= 17 && p >= 2) p -= 2;
        if (num(npc.dex) <= 14 && p >= 1) p -= 1;
        if (num(npc.traitperf) <= 24 && p >= 1) p -= 1;
        return Math.round(p);
    };

    setup.raanaManhunterNormalizeCells = function () {
        var V = State.variables;
        if (!V.manout) return;
        if (!Array.isArray(V.manout.cellbeds)) V.manout.cellbeds = [0,0,0,0,0,0];
        while (V.manout.cellbeds.length < 6) V.manout.cellbeds.push(0);
        if (!V.manout.taken || typeof V.manout.taken !== "object") V.manout.taken = {};
        for (var i = 1; i <= 6; i++) {
            var key = "slot" + i;
            var cur = V.manout.taken[key];
            if (!cur || typeof cur !== "object") cur = {state:0};
            if (!cur.bed2 || typeof cur.bed2 !== "object") cur.bed2 = {state:0};
            if (cur.state === undefined) cur.state = 0;
            if (cur.bed2.state === undefined) cur.bed2.state = 0;
            V.manout.taken[key] = cur;
        }
        if (!V.manout.dormfurn || typeof V.manout.dormfurn !== "object") V.manout.dormfurn = {beds:0, sofa:0, luxsofa:0, chair:0, shelf:0};
        if (V.manout.dormfurn.luxsofa === undefined) V.manout.dormfurn.luxsofa = 0;
        if (!V.manout.leaderfurn || typeof V.manout.leaderfurn !== "object") V.manout.leaderfurn = {bed:0, sofa:0, luxsofa:0, chair:0, shelf:0};
        if (V.manout.leaderfurn.luxsofa === undefined) V.manout.leaderfurn.luxsofa = 0;
        for (var cb = 0; cb < 6; cb++) V.manout.cellbeds[cb] = Math.max(0, Math.min(2, num(V.manout.cellbeds[cb])));
    };

    setup.raanaManhunterCellCapacity = function (cellIndex) {
        var V = State.variables;
        if (!V.manout) return 0;
        cellIndex = num(cellIndex);
        if (cellIndex < 1 || cellIndex > num(V.manout.cells)) return 0;
        var beds = Array.isArray(V.manout.cellbeds) ? num(V.manout.cellbeds[cellIndex - 1]) : 1;
        return beds >= 2 ? 2 : 1;
    };

    setup.raanaManhunterCellOccupancy = function (cellIndex) {
        var V = State.variables;
        setup.raanaManhunterNormalizeCells();
        cellIndex = num(cellIndex);
        var key = "slot" + cellIndex;
        var slot = V.manout.taken[key] || {state:0, bed2:{state:0}};
        var total = num(slot.state) >= 1 ? 1 : 0;
        if (setup.raanaManhunterCellCapacity(cellIndex) >= 2 && slot.bed2 && num(slot.bed2.state) >= 1) total += 1;
        return total;
    };

    setup.raanaManhunterPrisonCapacity = function () {
        var V = State.variables;
        if (!V.manout) return 0;
        var total = 0;
        for (var i = 1; i <= num(V.manout.cells); i++) total += setup.raanaManhunterCellCapacity(i);
        return total;
    };

    setup.raanaManhunterDormFull = function () {
        var V = State.variables;
        if (!V.manout || !V.manout.dormfurn) return false;
        if (num(V.manout.dorm) < 1) return false;
        return num(V.manout.dormfurn.beds) >= 8 && (num(V.manout.dormfurn.sofa) + num(V.manout.dormfurn.luxsofa)) >= 2 && num(V.manout.dormfurn.chair) >= 2 && num(V.manout.dormfurn.shelf) >= 2;
    };

    setup.raanaManhunterLeaderBedName = function () {
        var V = State.variables;
        var bed = V.manout && V.manout.leaderfurn ? num(V.manout.leaderfurn.bed) : 0;
        if (bed >= 3) return "Megabed";
        if (bed >= 2) return "Double bed";
        if (bed >= 1) return "Single bed";
        return "None";
    };

    setup.raanaManhunterLeaderFull = function () {
        var V = State.variables;
        if (!V.manout || !V.manout.leaderfurn) return false;
        return num(V.manout.leaderroom) >= 1 && num(V.manout.leaderfurn.bed) >= 3 && (num(V.manout.leaderfurn.sofa) + num(V.manout.leaderfurn.luxsofa)) >= 1 && num(V.manout.leaderfurn.chair) >= 2 && num(V.manout.leaderfurn.shelf) >= 2;
    };

    setup.raanaManhunterTrainingBonus = function () {
        var bonus = 0;
        if (setup.raanaManhunterDormFull()) bonus += 5;
        if (setup.raanaManhunterLeaderFull()) bonus += 5;
        return bonus;
    };

    setup.raanaManhunterOppositeCaptiveCount = function (leaderSex) {
        var V = State.variables;
        setup.raanaManhunterNormalizeCells();
        var neededSex = num(leaderSex) === 0 ? 1 : 0;
        var total = 0;
        for (var i = 1; i <= num(V.manout.cells); i++) {
            var slot = V.manout.taken["slot" + i];
            if (slot && num(slot.state) >= 1 && num(slot.sex) === neededSex) total += 1;
            if (setup.raanaManhunterCellCapacity(i) >= 2 && slot && slot.bed2 && num(slot.bed2.state) >= 1 && num(slot.bed2.sex) === neededSex) total += 1;
        }
        return total;
    };



    /* OUTPOST-ONLY NPC SLOTS
       129-132 = base dorm; 133-136 = upgraded dorm. */

    setup.raanaManhunterHomeSlotLimit = function () {
        var V = State.variables;
        if (V.ownannex2 === true) return 128;
        if (V.exhouse === true) return 96;
        if (V.bigdorms === true) return 80;
        return 64;
    };

    setup.raanaManhunterOutpostSlotEnd = function () {
        var V = State.variables;
        return (V.manout && num(V.manout.dorm) >= 1) ? 136 : 132;
    };

    setup.raanaManhunterFindSlot = function (actnpc) {
        var V = State.variables;
        if (!Array.isArray(V.slot)) return 0;
        var wanted = num(actnpc) + 1;
        for (var i = 1; i < V.slot.length; i++) {
            if (num(V.slot[i]) === wanted) return i;
        }
        return 0;
    };

    setup.raanaManhunterMoveToOutpost = function (actnpc) {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1 || !Array.isArray(V.slot)) return 0;

        while (V.slot.length <= 136) V.slot.push(0);

        var source = setup.raanaManhunterFindSlot(actnpc);
        if (!source) return 0;

        var end = setup.raanaManhunterOutpostSlotEnd();
        var npc = null;
        if (V.npc) {
            Object.keys(V.npc).some(function (key) {
                var candidate = V.npc[key];
                if (candidate && num(candidate.actnpc) === num(actnpc)) {
                    npc = candidate;
                    return true;
                }
                return false;
            });
        }
        /* RAANA MANHUNTER SLEEP ASSIGNMENT FIX V15.54 */
        if (npc) {
            if (npc.raanaManhunterHomeSleep === undefined && num(npc.sleep) !== 70) {
                npc.raanaManhunterHomeSleep = npc.sleep;
            }
            npc.sleep = 70;
        }
        if (source >= 129 && source <= end) return source;

        var dest = 0;
        for (var i = 129; i <= end; i++) {
            if (num(V.slot[i]) === 0) { dest = i; break; }
        }
        if (!dest) return 0;

        V.slot[dest] = V.slot[source];
        V.slot[source] = 0;
        if (num(V.activeslot) === source) V.activeslot = dest;
        return dest;
    };

    setup.raanaManhunterReturnHome = function (actnpc) {
        var V = State.variables;
        if (!Array.isArray(V.slot)) return 0;

        var source = setup.raanaManhunterFindSlot(actnpc);
        if (!source) return 0;

        var limit = setup.raanaManhunterHomeSlotLimit();
        if (source >= 1 && source <= limit) return source;

        var dest = 0;
        for (var i = 1; i <= limit; i++) {
            if (num(V.slot[i]) === 0) { dest = i; break; }
        }

        if (!dest) {
            try { window.alert("No free Household slot. This Manhunter cannot leave the Outpost yet."); } catch (e) {}
            return 0;
        }

        V.slot[dest] = V.slot[source];
        V.slot[source] = 0;
        if (num(V.activeslot) === source) V.activeslot = dest;

        var npc = null;
        if (V.npc) {
            Object.keys(V.npc).some(function (key) {
                var candidate = V.npc[key];
                if (candidate && num(candidate.actnpc) === num(actnpc)) {
                    npc = candidate;
                    return true;
                }
                return false;
            });
        }
        if (npc) {
            npc.sleep = npc.raanaManhunterHomeSleep === undefined ? 0 : npc.raanaManhunterHomeSleep;
            delete npc.raanaManhunterHomeSleep;
        }
        return dest;
    };

    setup.raanaManhunterSyncSlots = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1 || !V.npc || !Array.isArray(V.slot)) return;

        while (V.slot.length <= 136) V.slot.push(0);

        Object.keys(V.npc).forEach(function (k) {
            var npc = V.npc[k];
            if (npc && num(npc.dayblock) === 703) {
                setup.raanaManhunterMoveToOutpost(npc.actnpc);
            }
        });
    };

    /* Quantity score = team average of each member's (DEX + Survival)/2.
       Leader counts as a team member.
       Average Manhunter shifts probability points from the lowest result
       of the tier to its highest: 0=>0, 50=>5, 100=>10. */
    setup.raanaManhunterQuantityWeights = function (score, hunterAvg) {
        score = num(score);
        hunterAvg = Math.max(0, Math.min(100, num(hunterAvg)));

        var weights;
        if (score < 25) {
            weights = [{n:1,p:100},{n:2,p:0}];
        } else if (score < 45) {
            weights = [{n:1,p:85},{n:2,p:15}];
        } else if (score < 60) {
            weights = [{n:1,p:60},{n:2,p:35},{n:3,p:5}];
        } else if (score < 75) {
            weights = [{n:1,p:35},{n:2,p:40},{n:3,p:20},{n:4,p:5}];
        } else if (score < 90) {
            weights = [{n:1,p:20},{n:2,p:30},{n:3,p:35},{n:4,p:15}];
        } else if (score < 130) {
            weights = [{n:1,p:10},{n:2,p:20},{n:3,p:35},{n:4,p:30},{n:5,p:5}];
        } else {
            weights = [{n:5,p:50},{n:6,p:25},{n:7,p:20},{n:8,p:5}];
        }

        var shift = hunterAvg / 10;
        shift = Math.min(shift, weights[0].p);
        weights[0].p -= shift;
        weights[weights.length - 1].p += shift;
        return weights;
    };

    setup.raanaManhunterRollQuantity = function (weights) {
        var roll = Math.random() * 100;
        var cursor = 0;
        for (var i = 0; i < weights.length; i++) {
            cursor += num(weights[i].p);
            if (roll < cursor) return num(weights[i].n);
        }
        return num(weights[weights.length - 1].n);
    };


    /* Captive quality:
       1 independent quality roll per stored captive.
       Quality score = average team Manhunter Power + average Manhunter trait / 10.
       The trait modifier mirrors quantity: 0=>+0, 50=>+5, 100=>+10. */
    setup.raanaManhunterQualityWeights = function (score) {
        score = num(score);

        if (score < 5) {
            return [{n:1,p:35},{n:2,p:40},{n:3,p:25}];
        } else if (score < 10) {
            return [{n:3,p:20},{n:4,p:35},{n:5,p:30},{n:6,p:15}];
        } else if (score < 15) {
            return [{n:6,p:15},{n:7,p:30},{n:8,p:35},{n:9,p:20}];
        } else if (score < 20) {
            return [{n:9,p:15},{n:10,p:30},{n:11,p:35},{n:12,p:20}];
        } else if (score < 25) {
            return [{n:12,p:20},{n:13,p:35},{n:14,p:35},{n:15,p:10}];
        } else if (score < 30) {
            return [{n:14,p:35},{n:15,p:55},{n:16,p:10}];
        }
        return [{n:15,p:40},{n:16,p:60}];
    };

    setup.raanaManhunterRollQuality = function (weights) {
        var roll = Math.random() * 100;
        var cursor = 0;
        for (var i = 0; i < weights.length; i++) {
            cursor += num(weights[i].p);
            if (roll < cursor) return num(weights[i].n);
        }
        return num(weights[weights.length - 1].n);
    };


    /* MANHUNTER OUTPOST RAID SYSTEM V13.23
       Chance is intentionally independent from Manhunter/Guard/MC power.
       Captives, Ikaanos Control, Difficulty and Bandit Power determine whether a raid happens.
       Bandit Power contributes nothing at Bandit Standing 70+.
       Final raid chance is capped at 50%.

       Raid defence = sum of Manhunter Power for jobs 703 + 704 + wall defence.
       Walls: none 0, walls0 +50, walls1 +75, walls2 +125.

       Outpost 1 (base dorm):
         50-74 30%, 75-99 40%, 100-124 20%, 125-149 9%, 150 1%.
       Outpost 2 (expanded dorm):
         100-149 20%, 150-199 35%, 200-249 30%, 250-279 10%, 280-299 4%, 300 1%.
    */
    setup.raanaManhunterRaidChance = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) {
            return {chance:0, captives:0, control:0, bandits:0, difficulty:0};
        }

        var captives = Math.max(0, num(V.manout.takensl));
        var capMod = 0;
        if (captives >= 11) capMod = 35;
        else if (captives >= 9) capMod = 28;
        else if (captives >= 7) capMod = 22;
        else if (captives >= 5) capMod = 15;
        else if (captives >= 3) capMod = 10;
        else if (captives >= 1) capMod = 5;

        var control = (V.faction && V.faction.ikaanos) ? num(V.faction.ikaanos.control) : 40;
        var controlMod = 0;
        if (control <= 9) controlMod = 15;
        else if (control <= 19) controlMod = 10;
        else if (control <= 29) controlMod = 6;
        else if (control <= 39) controlMod = 3;

        var banditPower = (V.faction && V.faction.bandit) ? num(V.faction.bandit.power) : 0;
        var banditStanding = (V.faction && V.faction.bandit) ? num(V.faction.bandit.standing) : 0;
        var banditMod = 0;
        if (banditStanding < 70) {
            if (banditPower >= 2200) banditMod = 10;
            else if (banditPower >= 2150) banditMod = 8;
            else if (banditPower >= 2100) banditMod = 6;
            else if (banditPower >= 2050) banditMod = 4;
            else if (banditPower >= 2000) banditMod = 2;
        }

        var diff = num(V.diff);
        var diffMod = 0;
        if (diff <= 1) diffMod = -5;
        else if (diff >= 3) diffMod = 5;

        var chance = Math.max(0, Math.min(50, capMod + controlMod + banditMod + diffMod));
        return {
            chance: chance,
            captives: capMod,
            control: controlMod,
            bandits: banditMod,
            difficulty: diffMod,
            banditPower: banditPower,
            banditStanding: banditStanding,
            controlValue: control
        };
    };

    setup.raanaManhunterWallDefence = function () {
        var V = State.variables;
        if (!V.manout) return 0;
        var w = num(V.manout.walls);
        if (w >= 2) return 125;
        if (w >= 1) return 75;
        if (w >= 0) return 50;
        return 0;
    };

    setup.raanaManhunterRaidDefence = function () {
        var V = State.variables;
        var teamPower = 0;
        var members = 0;
        var root = (V.npc && typeof V.npc === "object") ? V.npc : {};
        Object.keys(root).forEach(function (k) {
            var npc = root[k];
            if (npc && (num(npc.dayblock) === 703 || num(npc.dayblock) === 704) && setup.raanaManhunterFitForDuty(npc)) {
                members++;
                teamPower += setup.raanaManhunterPersonalPower(npc);
            }
        });

        var wall = setup.raanaManhunterWallDefence();
        return {members:members, teamPower:teamPower, wall:wall, total:teamPower + wall};
    };

    setup.raanaManhunterRollRaidStrength = function () {
        var V = State.variables;
        var upgraded = V.manout && num(V.manout.dorm) >= 1;
        var roll = Math.random() * 100;
        var lo, hi;

        if (!upgraded) {
            if (roll < 30) { lo = 50; hi = 74; }
            else if (roll < 70) { lo = 75; hi = 99; }
            else if (roll < 90) { lo = 100; hi = 124; }
            else if (roll < 99) { lo = 125; hi = 149; }
            else { return 150; }
        } else {
            if (roll < 20) { lo = 100; hi = 149; }
            else if (roll < 55) { lo = 150; hi = 199; }
            else if (roll < 85) { lo = 200; hi = 249; }
            else if (roll < 95) { lo = 250; hi = 279; }
            else if (roll < 99) { lo = 280; hi = 299; }
            else { return 300; }
        }

        return lo + Math.floor(Math.random() * (hi - lo + 1));
    };

    setup.raanaManhunterLoseAllCaptives = function () {
        var V = State.variables;
        if (!V.manout) return 0;
        var lost = Math.max(0, num(V.manout.takensl));
        if (!V.manout.taken) V.manout.taken = {};
        for (var i = 1; i <= 6; i++) {
            V.manout.taken["slot" + i] = {state:0, bed2:{state:0}};
        }
        V.manout.takensl = 0;
        return lost;
    };

    setup.raanaManhunterRaidInjuries = function () {
        var V = State.variables;
        var injured = [];
        var root = (V.npc && typeof V.npc === "object") ? V.npc : {};

        Object.keys(root).forEach(function (k) {
            var npc = root[k];
            if (!npc || (num(npc.dayblock) !== 703 && num(npc.dayblock) !== 704)) return;
            if (!setup.raanaManhunterFitForDuty || !setup.raanaManhunterFitForDuty(npc)) return;

            var raidHealth = 1 + Math.floor(Math.random() * 10);
            npc.health = Math.min(num(npc.health), raidHealth);
            npc.tempstamina = -(20 + Math.floor(Math.random() * 31));

            npc.str = Math.max(1, num(npc.str) - 1);
            npc.dex = Math.max(1, num(npc.dex) - 1);
            npc.maxstamina = Math.max(1, num(npc.maxstamina) - 1);
            npc.melee = Math.max(0, num(npc.melee) - 1);
            npc.ranged = Math.max(0, num(npc.ranged) - 1);

            injured.push(npc.actnpc);
        });
        return injured;
    };

    setup.raanaManhunterBurnOutpost = function () {
        var V = State.variables;
        if (!V.manout) return;

        /* Land remains owned. Everything structural is reset to a fresh owned lot. */
        V.manout.land = 1;
        V.manout.built = 0;
        V.manout.dorm = 0;
        V.manout.walls = -1;
        V.manout.cells = 0;
        V.manout.leaderroom = 0;
        V.manout.leaderevents = 1;
        V.manout.capturesearch = 1;
        V.manout.infirmary = 0;
        V.manout.nursetendstim = 1;
        V.manout.nurseday = -1;
        V.manout.damageday = -1;
        V.manout.lastdamage = null;
        V.manout.lastnurse = null;
        V.manout.takensl = 0;
        V.manout.cellbeds = [0,0,0,0,0,0];
        V.manout.dormfurn = {beds:0, sofa:0, luxsofa:0, chair:0, shelf:0};
        V.manout.leaderfurn = {bed:0, sofa:0, luxsofa:0, chair:0, shelf:0};
        V.manout.taken = {
            slot1:{state:0, bed2:{state:0}}, slot2:{state:0, bed2:{state:0}}, slot3:{state:0, bed2:{state:0}},
            slot4:{state:0, bed2:{state:0}}, slot5:{state:0, bed2:{state:0}}, slot6:{state:0, bed2:{state:0}}
        };
        V.manout.captureday = -1;
        V.manout.lastcapture = null;
        V.manout.trainingday = -1;
        V.manout.lasttraining = null;
        V.manout.leadereventday = -1;
        V.manout.lastleaderevent = null;
    };

    setup.raanaManhunterResolveRaid = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) return null;

        var day = num(V.days);
        if (num(V.manout.raidday) === day) return V.manout.lastraid || null;
        V.manout.raidday = day;

        var chanceInfo = setup.raanaManhunterRaidChance();
        var report = {
            day: day,
            chance: chanceInfo.chance,
            chanceParts: chanceInfo,
            attacked: false,
            raidStrength: 0,
            defence: null,
            won: null,
            loot: null,
            captivesLost: 0,
            influenceLost: 0,
            injured: [],
            criticalRoll: false,
            destroyed: false,
            image: null,
            houseImage: null
        };

        V.manout.lastraid = report;

        if (Math.random() * 100 >= report.chance) return report;

        report.attacked = true;
        report.image = "Mods/HouseWars/Man.out/outpost_raid.png";
        report.houseImage = report.image;
        report.raidStrength = setup.raanaManhunterRollRaidStrength();
        report.defence = setup.raanaManhunterRaidDefence();
        report.won = report.defence.total >= report.raidStrength;

        if (report.won) {
            report.loot = setup.raanaManhunterRaidVictoryLoot(report.raidStrength);
            return report;
        }

        report.captivesLost = setup.raanaManhunterLoseAllCaptives();

        report.influenceLost = 2000;
        V.credit = Math.max(0, num(V.credit) - 2000);

        report.injured = setup.raanaManhunterRaidInjuries();

        /* 1% critical failure after a lost raid: Outpost is burned to the ground.
           The $40,000 land purchase is preserved. */
        if (Math.random() * 100 < 1) {
            report.criticalRoll = true;
            report.destroyed = true;
            report.image = "Mods/HouseWars/Man.out/Critical_Raid.png";
            report.houseImage = report.image;
            setup.raanaManhunterBurnOutpost();
        }

        return report;
    };

    setup.raanaManhunterResolveCapture = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) return null;
        setup.raanaManhunterNormalizeCells();

        var day = num(V.days);
        if (num(V.manout.captureday) === day) return V.manout.lastcapture || null;
        V.manout.captureday = day;

        /* RAANA MANHUNTER CAPTIVE SEARCH TOGGLE V13.42 */
        if (num(V.manout.capturesearch) !== 1) {
            V.manout.lastcapture = null;
            return null;
        }

        var team = setup.raanaManhunterNpcList().filter(function (npc) {
            return npc && (num(npc.dayblock) === 703 || num(npc.dayblock) === 704) && setup.raanaManhunterFitForDuty(npc);
        });

        var report = {
            day: day,
            members: team.length,
            chance: Math.min(75, team.length * 10),
            success: false,
            avgDexSurvival: 0,
            avgManhunter: 0,
            avgManhunterPower: 0,
            qualityTraitMod: 0,
            qualityScore: 0,
            qualityWeights: [],
            qualityRolls: [],
            sexRolls: [],
            weights: [],
            rolled: 0,
            stored: 0,
            lostToCapacity: 0
        };

        if (team.length > 0) {
            var dsTotal = 0;
            var hunterTotal = 0;
            var powerTotal = 0;

            team.forEach(function (npc) {
                dsTotal += (num(npc.dex) + num(npc.survival)) / 2;
                hunterTotal += Math.max(0, Math.min(100, num(npc.traitman)));
                powerTotal += setup.raanaManhunterPersonalPower(npc);
            });

            report.avgDexSurvival = dsTotal / team.length;
            report.avgManhunter = hunterTotal / team.length;
            report.avgManhunterPower = powerTotal / team.length;
            report.qualityTraitMod = report.avgManhunter / 10;
            report.qualityScore = report.avgManhunterPower + report.qualityTraitMod;
            report.qualityWeights = setup.raanaManhunterQualityWeights(report.qualityScore);
            report.weights = setup.raanaManhunterQuantityWeights(report.avgDexSurvival, report.avgManhunter);
        }

        V.manout.lastcapture = report;

        if (team.length === 0) return report;
        if (Math.random() * 100 >= report.chance) return report;

        report.success = true;
        report.rolled = setup.raanaManhunterRollQuantity(report.weights);

        var free = [];
        var occupied = 0;
        for (var s = 1; s <= num(V.manout.cells); s++) {
            var key = "slot" + s;
            var slot = V.manout.taken[key];
            if (num(slot.state) >= 1) occupied++; else free.push({key:key, bed:1});
            if (setup.raanaManhunterCellCapacity(s) >= 2) {
                if (slot.bed2 && num(slot.bed2.state) >= 1) occupied++; else free.push({key:key, bed:2});
            }
        }

        report.stored = Math.min(report.rolled, free.length);
        report.lostToCapacity = Math.max(0, report.rolled - report.stored);

        for (var j = 0; j < report.stored; j++) {
            var quality = setup.raanaManhunterRollQuality(report.qualityWeights);
            var sex = Math.random() < 0.5 ? 0 : 1;
            report.qualityRolls.push(quality);
            report.sexRolls.push(sex);
            var target = free[j];
            var entry = {state:1, pending:1, captureday:day, id:quality, quality:quality, sex:sex};
            if (target.bed === 2) V.manout.taken[target.key].bed2 = entry;
            else {
                V.manout.taken[target.key].state = 1;
                V.manout.taken[target.key].pending = 1;
                V.manout.taken[target.key].captureday = day;
                V.manout.taken[target.key].id = quality;
                V.manout.taken[target.key].quality = quality;
                V.manout.taken[target.key].sex = sex;
            }
        }

        V.manout.takensl = occupied + report.stored;
        return report;
    };

    setup.raanaManhunterResolveLeaderRoomEvent = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) return null;
        var day = num(V.days);
        if (num(V.manout.leadereventday) === day) return V.manout.lastleaderevent || null;
        V.manout.leadereventday = day;
        setup.raanaManhunterNormalizeCells();

        var npcs = setup.raanaManhunterNpcList();
        var leader = npcs.find(function (npc) { return num(npc.dayblock) === 704; });
        var bedType = V.manout.leaderfurn ? num(V.manout.leaderfurn.bed) : 0;
        var report = {day:day, triggered:false, leader:leader ? leader.actnpc : null, bedType:bedType, requiredCaptives:0, matchingCaptives:0, happiness:0, affection:0, oral:0, corr:0};
        V.manout.lastleaderevent = report;
        /* RAANA MANHUNTER LEADER EVENT TOGGLE V13.39 */
        if (num(V.manout.leaderevents) !== 1) return report;
        if (!leader || num(V.manout.leaderroom) < 1 || bedType < 2) return report;

        var req = bedType >= 3 ? 2 : 1;
        report.requiredCaptives = req;
        var leaderSex = num(leader.sex);
        report.matchingCaptives = setup.raanaManhunterOppositeCaptiveCount(leaderSex);
        if (report.matchingCaptives < req) return report;

        report.triggered = true;
        report.happiness = bedType >= 3 ? 2 : 1;
        report.affection = report.happiness;
        leader.happiness = num(leader.happiness) + report.happiness;
        leader.masterlove = num(leader.masterlove) + report.affection;
        var intimateRoll = Math.random() * 100;
        if (intimateRoll < (bedType >= 3 ? 75 : 50)) {
            leader.likesadist = num(leader.likesadist) + 1;
            leader.oralxp = num(leader.oralxp) + 1;
            report.corr = 1;
            report.oral = 1;
        }
        return report;
    };

    setup.raanaManhunterResolveTraining = function () {
        var V = State.variables;
        if (!V.manout || Number(V.manout.built) !== 1) return null;
        var day = num(V.days);
        if (num(V.manout.trainingday) === day) return V.manout.lasttraining || null;
        V.manout.trainingday = day;

        var npcs = setup.raanaManhunterNpcList();
        var leader = npcs.find(function (npc) { return num(npc.dayblock) === 704 && setup.raanaManhunterFitForDuty(npc); });
        var hunters = npcs.filter(function (npc) { return num(npc.dayblock) === 703 && setup.raanaManhunterFitForDuty(npc); });
        var bonus = setup.raanaManhunterTrainingBonus();
        var report = {day: day, leader: leader ? leader.actnpc : null, roomBonus: bonus, students: []};
        V.manout.lasttraining = report;
        if (!leader || Number(V.manout.leaderroom) !== 1 || hunters.length === 0) return report;

        ["dex", "survival", "discipline", "traitman"].forEach(function (key) {
            hunters.forEach(function (npc) {
                var before = num(npc[key]);
                var cap = num(leader[key]);
                var chance = setup.raanaManhunterLearningChance(before, cap, bonus);
                if (chance > 0 && Math.random() * 100 < chance) {
                    npc[key] = Math.min(cap, before + 1);
                    if (key === "traitman") npc[key] = Math.min(100, npc[key]);
                    var rec = report.students.find(function (r) { return r.actnpc === npc.actnpc; });
                    if (!rec) { rec = {actnpc: npc.actnpc, gains: []}; report.students.push(rec); }
                    rec.gains.push(key);
                }
            });
        });
        return report;
    };
}());


/* RAANA MANHUNTER NURSE LOGIC V13.42 */
(function () {
    "use strict";
    var num = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
    setup.raanaManhunterResolveNurse = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1 || num(V.manout.infirmary) !== 1) return null;
        var day = num(V.days);
        if (num(V.manout.nurseday) === day) return V.manout.lastnurse || null;
        V.manout.nurseday = day;
        var npcs = setup.raanaManhunterNpcList();
        var nurse = npcs.find(function (npc) { return num(npc.dayblock) === 705; });
        var report = {day:day, nurse:null, medicine:null, medicineGain:0, baseHealed:0, tendstimsUsed:0, tendstimEnabled:num(V.manout.nursetendstim) === 1, patients:[]};
        V.manout.lastnurse = report;
        if (!nurse) return report;
        report.nurse = nurse.actnpc; report.medicine = num(nurse.med);
        var leader = npcs.find(function (npc) { return num(npc.dayblock) === 704; });
        var hunters = npcs.filter(function (npc) { return num(npc.dayblock) === 703; });
        var patients = []; if (leader) patients.push(leader); hunters.forEach(function (npc) { patients.push(npc); });
        patients.forEach(function (patient) {
            var maxhp = Math.max(0, num(patient.toughness));
            var before = Math.max(0, num(patient.health));
            if (maxhp <= 0 || before >= maxhp) return;
            var baseAmount = num(nurse.med) >= 100 ? 40 : 20;
            var base = Math.min(baseAmount, maxhp - before);
            patient.health = Math.min(maxhp, before + base);
            report.baseHealed += base;
            var used = 0;
            if (num(V.manout.nursetendstim) === 1) {
                while (num(patient.health) < maxhp && num(V.ownstimb) >= 1) { V.ownstimb = num(V.ownstimb) - 1; used += 1; report.tendstimsUsed += 1; patient.health = Math.min(maxhp, num(patient.health) + 30); }
            }
            report.patients.push({actnpc:patient.actnpc, before:before, after:num(patient.health), base:base, tendstims:used});
        });
        if (num(nurse.med) < 60 && Math.random() * 100 < 5) { nurse.med = Math.min(60, num(nurse.med) + 1); report.medicineGain = 1; }
        report.medicineAfter = num(nurse.med);
        return report;
    };
}());


/* RAANA MANHUNTER DAMAGE LOGIC V13.32.2 */
(function () {
    "use strict";

    var num = function (v) {
        v = Number(v);
        return isFinite(v) ? v : 0;
    };

    var randint = function (min, max) {
        return min + Math.floor(Math.random() * (max - min + 1));
    };

    setup.raanaManhunterResolveDailyDamage = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) return null;

        var day = num(V.days);
        if (num(V.manout.damageday) === day) return V.manout.lastdamage || null;
        V.manout.damageday = day;

        var npcs = setup.raanaManhunterNpcList();

        /* Only staff healthy enough to work can receive routine work injuries. */
        var staff = npcs.filter(function (npc) {
            var job = num(npc.dayblock);
            return (job === 703 || job === 704) &&
                   setup.raanaManhunterFitForDuty &&
                   setup.raanaManhunterFitForDuty(npc);
        });

        var report = {day:day, staff:[]};
        V.manout.lastdamage = report;

        staff.forEach(function (npc) {
            var dex = Math.max(0, num(npc.dex));
            var shift = Math.max(0, Math.min(1, (50 - dex) / 50));

            var weights = [
                35 - 15 * shift,  /* 0 damage */
                25 - 5 * shift,   /* 1-15 */
                18,               /* 16-30 */
                12 + 5 * shift,   /* 31-50 */
                7 + 8 * shift,    /* 51-65 */
                3 + 7 * shift     /* 66-80 */
            ];

            var roll = Math.random() * 100;
            var cursor = 0;
            var band = 0;

            for (var i = 0; i < weights.length; i++) {
                cursor += weights[i];
                if (roll < cursor) {
                    band = i;
                    break;
                }
            }

            var raw = 0;
            if (band === 1) raw = randint(1, 15);
            else if (band === 2) raw = randint(16, 30);
            else if (band === 3) raw = randint(31, 50);
            else if (band === 4) raw = randint(51, 65);
            else if (band === 5) raw = randint(66, 80);

            var armor = Math.max(0, num(npc.armorpower));
            var damage = Math.max(0, raw - armor);
            var before = Math.max(0, num(npc.health));

            /* Routine work injuries are non-lethal for now. */
            if (before >= 1 && damage > 0) {
                npc.health = Math.max(1, before - damage);
            }

            report.staff.push({
                actnpc:npc.actnpc,
                dex:dex,
                armor:armor,
                rawDamage:raw,
                damage:damage,
                before:before,
                after:num(npc.health)
            });
        });

        return report;
    };
}());

/* RAANA MANHUNTER FIXES V13.33 */


/* RAANA MANHUNTER RAID LOOT V13.41 */
(function () {
    "use strict";

    var num = function (v) {
        v = Number(v);
        return isFinite(v) ? v : 0;
    };

    var randint = function (min, max) {
        min = Math.floor(min);
        max = Math.floor(max);
        if (max < min) max = min;
        return min + Math.floor(Math.random() * (max - min + 1));
    };

    setup.raanaManhunterRaidVictoryLoot = function (strength) {
        var V = State.variables;
        strength = Math.max(0, num(strength));

        var loot = {
            merchandise: 0,
            tendstims: 0,
            artifactCommon: 0,
            artifactUncommon: 0,
            weapon: null
        };

        /* V13.41: +50% Merchandise compared with the previous raid loot.
           Average is about 300 Merchandise per 100 Raid Strength;
           actual reward rolls from 225% to 375% of strength. */
        loot.merchandise = randint(Math.round(strength * 2.25), Math.round(strength * 3.75));
        V.swag = num(V.swag) + loot.merchandise;

        /* Small extras, always in low quantities. */
        var tendChance = Math.min(35, 5 + Math.floor(strength / 10));
        if (Math.random() * 100 < tendChance) {
            loot.tendstims = 1;
            if (strength >= 250 && Math.random() * 100 < 25) loot.tendstims += 1;
            V.ownstimb = num(V.ownstimb) + loot.tendstims;
        }

        var commonChance = Math.min(20, 5 + Math.floor(strength / 20));
        if (Math.random() * 100 < commonChance) {
            loot.artifactCommon = 1;
            V.ownartifact = num(V.ownartifact) + 1;
        }

        if (strength >= 150) {
            var uncommonChance = Math.min(15, 5 + Math.floor((strength - 150) / 15));
            if (Math.random() * 100 < uncommonChance) {
                loot.artifactUncommon = 1;
                V.ownartifact2 = num(V.ownartifact2) + 1;
            }
        }

        /* V13.41: At Raid Strength 200+, there is a flat 75% chance
           for exactly one weapon. */
        if (strength >= 200) {
            var weaponChance = 75;
            if (Math.random() * 100 < weaponChance) {
                var weapons = [
                    {key:"owncoil", label:"Coilgun"},
                    {key:"ownpowerkatana", label:"Power Katana"},
                    {key:"owngaxe", label:"Great Axe"},
                    {key:"owngsword", label:"Greatsword"},
                    {key:"ownsword", label:"Sword"}
                ];
                var pick = weapons[randint(0, weapons.length - 1)];
                V[pick.key] = num(V[pick.key]) + 1;
                loot.weapon = pick.label;
            }
        }

        return loot;
    };
}());



/* RAANA MANHUNTER DORM FLOOR CRAWLERS V15.43 */
(function () {
    "use strict";
    function num(v) { v = Number(v); return isFinite(v) ? v : 0; }

    function captiveRefs() {
        var V = State.variables, out = [];
        if (!V.manout || !V.manout.taken) return out;
        if (setup.raanaManhunterNormalizeCells) setup.raanaManhunterNormalizeCells();
        for (var cell = 1; cell <= num(V.manout.cells); cell++) {
            var key = "slot" + cell, slot = V.manout.taken[key];
            if (!slot) continue;
            if (num(slot.state) === 1) out.push({cell:cell, bed:1, key:key});
            if (setup.raanaManhunterCellCapacity && setup.raanaManhunterCellCapacity(cell) >= 2 &&
                slot.bed2 && num(slot.bed2.state) === 1) {
                out.push({cell:cell, bed:2, key:key});
            }
        }
        return out;
    }

    setup.raanaManhunterRemoveRandomDormCaptive = function () {
        var V = State.variables, refs = captiveRefs();
        if (!refs.length) return null;
        var chosen = refs[Math.floor(Math.random() * refs.length)];
        var slot = V.manout.taken[chosen.key];
        if (chosen.bed === 2) {
            slot.bed2 = {state:0};
        } else {
            slot.state = 0;
            delete slot.pending;
            delete slot.captureday;
            delete slot.id;
            delete slot.quality;
            delete slot.sex;
        }
        V.manout.takensl = Math.max(0, num(V.manout.takensl) - 1);
        return chosen;
    };

    setup.raanaManhunterResolveDormFloorCrawlers = function () {
        var V = State.variables;
        if (!V.manout || num(V.manout.built) !== 1) return null;
        var day = num(V.days);
        if (num(V.manout.dormcrawlerday) === day) return V.manout.lastdormcrawler || null;
        V.manout.dormcrawlerday = day;

        var hunters = setup.raanaManhunterNpcList().filter(function (npc) {
            return npc && num(npc.dayblock) === 703;
        });
        var refs = captiveRefs();
        var report = {
            day:day, enabled:num(V.manout.dormfloorcrawlers) === 1,
            captivesBefore:refs.length, beneficiaries:[], corruptionRaised:[], escaped:null
        };
        V.manout.lastdormcrawler = report;

        if (!report.enabled || hunters.length === 0 || refs.length === 0) return report;

        hunters.forEach(function (npc) {
            if (num(npc.likesadist) >= 50) {
                npc.happiness = num(npc.happiness) + 4;
                npc.masterlove = num(npc.masterlove) + 1;
                report.beneficiaries.push(npc.actnpc);
            }
        });

        /* One shared 5% roll per night. On success every Dormitory Manhunter
           gains +1 Corruption, including those below 50, capped at 80. */
        if (Math.random() * 100 < 5) {
            hunters.forEach(function (npc) {
                var before = num(npc.likesadist);
                if (before < 80) {
                    npc.likesadist = Math.min(80, before + 1);
                    report.corruptionRaised.push(npc.actnpc);
                }
            });
        }

        /* Independent shared 10% nightly escape roll. */
        if (Math.random() * 100 < 10) {
            report.escaped = setup.raanaManhunterRemoveRandomDormCaptive();
        }
        return report;
    };
}());


/* RAANA CHILD INHERITANCE PREVIEW V15.49 */
(function () {
    "use strict";

    var GENERAL = [
        ["aca", "Academics"], ["admin", "Administration"],
        ["med", "Medicine"], ["tech", "Science"], ["occult", "Occult"],
        ["domestic", "Domestic"], ["acro", "Acrobatics"],
        ["dancing", "Dancing"], ["per", "Performance"],
        ["singing", "Singing"], ["garden", "Gardening"],
        ["survival", "Survival"]
    ];
    var PHYSICAL = [
        ["str", "Strength"], ["maxstamina", "Stamina"],
        ["melee", "Melee"], ["ranged", "Ranged"]
    ];

    function parentName(child, kind) {
        var value = kind === "mother" ? child.mother : child.father;
        if (typeof value === "string" && value.trim().length) return value.trim();
        return kind === "mother" ? "Mother" : (kind === "father" ? "Father" : "Unknown");
    }

    function role(kind) {
        return kind === "mother" ? "Mother" : (kind === "father" ? "Father" : "Unknown");
    }

    function potentialText(child, definitions) {
        var caps = child && child.raanaGeneticCaps && typeof child.raanaGeneticCaps === "object"
            ? child.raanaGeneticCaps : {};
        var values = [];
        definitions.forEach(function (entry) {
            var value = Number(caps[entry[0]]);
            if (Number.isFinite(value)) values.push(entry[1] + " " + Math.round(value));
        });
        return values.length ? values.join(", ") : "No inherited potential recorded";
    }

    setup.raanaChildInheritancePreview = function (child) {
        if (!child) return null;
        if (setup.raanaEnsureChildGenetics) setup.raanaEnsureChildGenetics(child);
        var generalKind = child.raanaSkillParent || "unknown";
        var physicalKind = child.raanaBodyParent ||
            (Number(child.sex) === 1 ? "father" : "mother");
        return {
            generalRole: role(generalKind),
            generalName: parentName(child, generalKind),
            physicalRole: role(physicalKind),
            physicalName: parentName(child, physicalKind),
            generalText: potentialText(child, GENERAL),
            physicalText: potentialText(child, PHYSICAL)
        };
    };
}());

/* RAANA GROUPED CHILD INHERITANCE V15.53 */
(function () {
    "use strict";

    var GROUPS = [
        {id:"beauty", label:"Beauty", keys:[["beauty","Beauty"]]},
        {id:"combat", label:"Combat", keys:[["melee","Melee"],["ranged","Ranged"]]},
        {id:"strength", label:"Strength", keys:[["str","Strength"],["maxstamina","Stamina"]]},
        {id:"dexterity", label:"Dexterity", keys:[["dex","Dexterity"],["acro","Acrobatics"]]},
        {id:"artistic", label:"Artistic", keys:[["dancing","Dancing"],["singing","Singing"],["per","Performance"]]},
        {id:"discipline", label:"Discipline", keys:[["discipline","Discipline"],["domestic","Domestic"]]},
        {id:"freeThinking", label:"Free Thinking", keys:[["willpower","Willpower"],["kind","Kindness"],["charisma","Charisma"],["respect","Respect"]]},
        {id:"mental", label:"Mental", keys:[["int","Intelligence"]]},
        {id:"education", label:"Education", keys:[["aca","Academics"],["tech","Science"]]},
        {id:"professional", label:"Professional", keys:[["admin","Administration"],["med","Medicine"]]},
        {id:"adventure", label:"Adventure", keys:[["garden","Gardening"],["survival","Survival"]]},
        {id:"occult", label:"Occult", keys:[["occult","Occult"]]},
        {id:"faith", label:"Faith", keys:[["devotion","Devotion"]]}
    ];

    var ALL_KEYS = [];
    GROUPS.forEach(function (group) {
        group.keys.forEach(function (entry) {
            if (ALL_KEYS.indexOf(entry[0]) < 0) ALL_KEYS.push(entry[0]);
        });
    });

    function finiteNumber(value) {
        var n = Number(value);
        return Number.isFinite(n) ? n : null;
    }

    function rounded(value) {
        return Math.max(0, Math.round(value));
    }

    function npcRef(npc) {
        if (!npc) return null;
        if (typeof setup.raanaLineageRef === "function") return setup.raanaLineageRef(npc);
        if (typeof setup.raanaNpcRefV14 === "function") return setup.raanaNpcRefV14(npc);
        return null;
    }

    function npcPotential(npc, key) {
        if (!npc) return null;
        var current = finiteNumber(npc[key]);
        var inherited = npc.raanaGeneticCaps && typeof npc.raanaGeneticCaps === "object"
            ? finiteNumber(npc.raanaGeneticCaps[key]) : null;
        if (current === null) return inherited;
        if (inherited === null) return current;
        return Math.max(current, inherited);
    }

    function mcPotential(key) {
        var V = State.variables || {};
        var map = {
            beauty:"masterbeauty", melee:"melee", ranged:"ranged",
            str:"masterstrength", maxstamina:"masterstamina", dex:"masterdex",
            willpower:"masterwill", int:"masterint", aca:"aca", tech:"tech",
            admin:"masteradmin", med:"medicine", per:"performance",
            survival:"survival", occult:"occult"
        };
        if (key === "devotion") return V.mcrel ? finiteNumber(V.mcrel.devotion) : null;
        return map[key] ? finiteNumber(V[map[key]]) : null;
    }

    function parentPotential(parent, fatherIsMC, key) {
        return fatherIsMC ? mcPotential(key) : npcPotential(parent, key);
    }

    /* One donor roll per approved group.  If the selected donor has the
       higher value it passes intact; if it has the lower value, the child
       receives the rounded parental average.  Missing MC-only NPC skills
       safely fall back to the parent who actually owns that statistic. */
    function inheritedValue(motherValue, fatherValue, useMother) {
        if (motherValue === null && fatherValue === null) return null;
        if (motherValue === null) return rounded(fatherValue);
        if (fatherValue === null) return rounded(motherValue);
        var selected = useMother ? motherValue : fatherValue;
        var other = useMother ? fatherValue : motherValue;
        if (selected >= other) return rounded(selected);
        return rounded((selected + other) / 2);
    }

    function parentSnapshot(npc) {
        if (!npc) return null;
        if (typeof setup.raanaParentSnapshot === "function") return setup.raanaParentSnapshot(npc);
        return npc;
    }

    function mcFaith() {
        var V = State.variables || {};
        return V.mcrel ? finiteNumber(V.mcrel.faith) : null;
    }

    function npcFaith(npc) {
        return npc ? finiteNumber(npc.traitrel) : null;
    }

    function selectedFaith(mother, father, fatherIsMC, useMother) {
        var motherFaith = npcFaith(mother);
        var fatherFaith = fatherIsMC ? mcFaith() : npcFaith(father);
        var selected = useMother ? motherFaith : fatherFaith;
        if (selected !== null) return Math.round(selected);
        var fallback = useMother ? fatherFaith : motherFaith;
        return fallback === null ? null : Math.round(fallback);
    }

    setup.raanaInheritanceGroupsV1553 = GROUPS.map(function (group) {
        return {id:group.id, label:group.label, keys:group.keys.map(function (entry) { return entry.slice(); })};
    });
    setup.raanaGeneticSkillKeys = ALL_KEYS.slice();

    setup.raanaCreateChildGenetics = function (mother, father, sex) {
        var fatherIsMC = !father;
        var male = Number(sex) === 1;
        var motherRef = npcRef(mother);
        var fatherRef = fatherIsMC ? "MC" : npcRef(father);
        var caps = {};
        var donors = {};
        var faith = null;

        GROUPS.forEach(function (group) {
            var useMother = Math.random() < 0.5;
            donors[group.id] = {
                kind: useMother ? "mother" : "father",
                ref: useMother ? motherRef : fatherRef
            };
            group.keys.forEach(function (entry) {
                var key = entry[0];
                var value = inheritedValue(
                    npcPotential(mother, key),
                    parentPotential(father, fatherIsMC, key),
                    useMother
                );
                if (value !== null) caps[key] = value;
            });
            if (group.id === "faith") {
                faith = selectedFaith(mother, father, fatherIsMC, useMother);
            }
        });

        var bodyKind = male ? "father" : "mother";
        var bodyRef = male ? fatherRef : motherRef;
        var initial = {};
        ["beauty", "int", "dex"].forEach(function (key) {
            if (Object.prototype.hasOwnProperty.call(caps, key)) initial[key] = caps[key];
        });

        return {
            version: 5,
            parents: [motherRef, fatherRef],
            skillParent: "grouped",
            skillParentRef: null,
            bodyParent: bodyKind,
            bodyParentRef: bodyRef,
            sendoffParentSnapshot: male ? (fatherIsMC ? "MC" : parentSnapshot(father)) : parentSnapshot(mother),
            groupDonors: donors,
            initial: initial,
            faith: faith,
            caps: caps
        };
    };

    function allNpc() {
        var V = State.variables || {};
        return V.npc || {};
    }

    function uniqueNpcByName(name, excludeNpc) {
        if (typeof name !== "string" || !name.length) return null;
        var table = allNpc();
        var keys = Object.keys(table);
        var found = null;
        for (var i = 0; i < keys.length; i += 1) {
            var npc = table[keys[i]];
            if (!npc || npc === excludeNpc || npc.girlname !== name) continue;
            if (found) return null;
            found = npc;
        }
        return found;
    }

    function npcByRef(ref, excludeNpc) {
        if (!ref || ref === "MC") return null;
        var found = typeof setup.raanaFindNpcByRefV14 === "function"
            ? setup.raanaFindNpcByRefV14(ref) : null;
        return found === excludeNpc ? null : found;
    }

    function isMcName(name) {
        var V = State.variables || {};
        return name === "MC" || name === V.pcFirstName || name === V.pcLastName;
    }

    function copyGenetics(target, genetics, keepInitial) {
        target.raanaGeneticsVersion = genetics.version;
        target.raanaParents = genetics.parents.slice();
        target.raanaSkillParent = genetics.skillParent;
        target.raanaSkillParentRef = genetics.skillParentRef;
        target.raanaBodyParent = genetics.bodyParent;
        target.raanaBodyParentRef = genetics.bodyParentRef;
        target.raanaSendoffParentSnapshot = genetics.sendoffParentSnapshot;
        target.raanaSendoffParentSnapshotResolved = true;
        target.raanaGroupDonors = Object.assign({}, genetics.groupDonors);
        target.raanaGeneticCaps = Object.assign({}, genetics.caps);
        target.raanaInheritedFaith = genetics.faith;
        if (keepInitial !== false) target.raanaInheritedInitial = Object.assign({}, genetics.initial);
        return target;
    }

    setup.raanaEnsureGroupedChildGeneticsV1553 = function (npc) {
        if (!npc) return npc;
        if (Number(npc.raanaGeneticsVersion) >= 5 &&
            npc.raanaGeneticCaps && npc.raanaGroupDonors) return npc;
        if (npc.mychild !== true && !npc.raanaGeneticCaps && !Array.isArray(npc.raanaParents)) return npc;

        var refs = Array.isArray(npc.raanaParents) ? npc.raanaParents : [];
        var mother = npcByRef(refs[0], npc) || uniqueNpcByName(npc.mother, npc);
        var fatherIsMC = refs[1] === "MC" || isMcName(npc.father);
        var father = fatherIsMC ? null : (npcByRef(refs[1], npc) || uniqueNpcByName(npc.father, npc));

        if (mother && (fatherIsMC || father)) {
            var genetics = setup.raanaCreateChildGenetics(mother, father, npc.sex);
            return copyGenetics(npc, genetics, true);
        }

        /* If an old save no longer has enough parent data, preserve its old
           caps instead of inventing a parent or destroying valid potential. */
        npc.raanaGeneticsVersion = 5;
        npc.raanaGroupDonors = npc.raanaGroupDonors || {};
        npc.raanaGeneticCaps = npc.raanaGeneticCaps || {};
        return npc;
    };

    var previousEnsure = setup.raanaEnsureChildGenetics;
    setup.raanaEnsureChildGenetics = function (npc) {
        if (typeof previousEnsure === "function") previousEnsure(npc);
        return setup.raanaEnsureGroupedChildGeneticsV1553(npc);
    };

    setup.raanaGeneticSummary = function (npc) {
        if (!npc) return null;
        setup.raanaEnsureChildGenetics(npc);
        return {
            parents: Array.isArray(npc.raanaParents) ? npc.raanaParents.slice() : [],
            bodyParent: npc.raanaBodyParent || null,
            bodyParentRef: npc.raanaBodyParentRef || null,
            groupDonors: Object.assign({}, npc.raanaGroupDonors || {}),
            initial: Object.assign({}, npc.raanaInheritedInitial || {}),
            faith: npc.raanaInheritedFaith,
            caps: Object.assign({}, npc.raanaGeneticCaps || {})
        };
    };

    function parentName(child, kind) {
        var value = kind === "mother" ? child.mother : child.father;
        if (typeof value === "string" && value.trim().length) return value.trim();
        return kind === "mother" ? "Mother" : "Father";
    }

    function role(kind) {
        return kind === "mother" ? "Mother" : (kind === "father" ? "Father" : "Legacy");
    }

    setup.raanaChildInheritancePreview = function (child) {
        if (!child) return null;
        setup.raanaEnsureChildGenetics(child);
        var caps = child.raanaGeneticCaps || {};
        var donors = child.raanaGroupDonors || {};
        var lines = [];
        GROUPS.forEach(function (group) {
            var donor = donors[group.id] || {};
            var values = [];
            group.keys.forEach(function (entry) {
                var value = finiteNumber(caps[entry[0]]);
                if (value !== null) values.push(entry[1] + " " + Math.round(value));
            });
            if (!values.length) return;
            lines.push("''" + group.label.toUpperCase() + ":'' " +
                role(donor.kind) + " - " + parentName(child, donor.kind) +
                " | " + values.join(", "));
        });
        return {groupsText: lines.length ? lines.join("<br>") : "No inherited potential recorded"};
    };
}());

/* RAANA CHILD INHERITANCE AND TRAINING V15.64 */
(function () {
    "use strict";

    var GROUPS = [
        {id:"beauty", label:"Beauty", keys:[["beauty","Beauty"]]},
        {id:"combat", label:"Combat", keys:[["melee","Melee"],["ranged","Ranged"]]},
        {id:"strength", label:"Physical", keys:[["str","Strength"],["maxstamina","Stamina"]]},
        {id:"dexterity", label:"Dexterity", keys:[["dex","Dexterity"],["acro","Acrobatics"]]},
        {id:"artistic", label:"Artistic", keys:[["dancing","Dancing"],["singing","Singing"],["per","Performance"]]},
        {id:"discipline", label:"Discipline", keys:[["discipline","Discipline"],["domestic","Domestic"]]},
        {id:"freeThinking", label:"Free Thinking", keys:[["willpower","Willpower"],["kind","Kindness"],["charisma","Charisma"],["respect","Respect"]]},
        {id:"mental", label:"Mental", keys:[["int","Intelligence"]]},
        {id:"education", label:"Education", keys:[["aca","Academics"],["tech","Science"]]},
        {id:"professional", label:"Professional", keys:[["admin","Administration"],["med","Medicine"]]},
        {id:"adventure", label:"Adventure", keys:[["garden","Gardening"],["survival","Survival"]]},
        {id:"occult", label:"Occult", keys:[["occult","Occult"]]},
        {id:"faith", label:"Faith", keys:[]}
    ];

    /* Practical repeatable-training references.  Inheritance below or equal
       to these values is ignored.  Only the routes patched below can use the
       inherited extension. */
    var TRAINING_CAPS = {
        str:130, maxstamina:120,
        acro:130, dancing:130, occult:100,
        aca:130, tech:130, med:130, domestic:130, admin:130,
        garden:130, survival:120, charisma:100
    };

    var CLASSROOM_KEYS = {
        domestic:true, garden:true, tech:true, aca:true,
        admin:true, survival:true, med:true, charisma:true
    };

    function finite(value) {
        var number = Number(value);
        return Number.isFinite(number) ? number : null;
    }

    function rounded(value) {
        return Math.max(0, Math.round(Number(value) || 0));
    }

    function mutation() {
        return [-5, 0, 5][Math.floor(Math.random() * 3)];
    }

    function npcRef(npc) {
        if (!npc) return null;
        if (typeof setup.raanaLineageRef === "function") return setup.raanaLineageRef(npc);
        if (typeof setup.raanaNpcRefV14 === "function") return setup.raanaNpcRefV14(npc);
        return null;
    }

    function npcPotential(npc, key) {
        if (!npc) return null;
        var current = finite(npc[key]);
        var inherited = npc.raanaGeneticCaps && typeof npc.raanaGeneticCaps === "object"
            ? finite(npc.raanaGeneticCaps[key]) : null;
        if (current === null) return inherited;
        if (inherited === null) return current;
        return Math.max(current, inherited);
    }

    function mcPotential(key) {
        var V = State.variables || {};
        var map = {
            beauty:"masterbeauty", melee:"melee", ranged:"ranged",
            str:"masterstrength", maxstamina:"masterstamina", dex:"masterdex",
            willpower:"masterwill", charisma:"mastercharm", int:"masterint",
            aca:"aca", tech:"tech", admin:"masteradmin", med:"medicine",
            per:"performance", survival:"survival", occult:"occult"
        };
        return map[key] ? finite(V[map[key]]) : null;
    }

    function parentPotential(parent, fatherIsMC, key) {
        return fatherIsMC ? mcPotential(key) : npcPotential(parent, key);
    }

    function inheritedBase(motherValue, fatherValue, useMother) {
        if (motherValue === null && fatherValue === null) return null;
        if (motherValue === null) return rounded(fatherValue);
        if (fatherValue === null) return rounded(motherValue);
        var selected = useMother ? motherValue : fatherValue;
        var other = useMother ? fatherValue : motherValue;
        if (selected >= other) return rounded(selected);
        return rounded((selected + other) / 2);
    }

    function selectedActual(motherValue, fatherValue, useMother) {
        var selected = useMother ? motherValue : fatherValue;
        if (selected !== null) return rounded(selected);
        var fallback = useMother ? fatherValue : motherValue;
        return fallback === null ? null : rounded(fallback);
    }

    function mcFaith() {
        var V = State.variables || {};
        return V.mcrel ? finite(V.mcrel.faith) : null;
    }

    function npcFaith(npc) {
        return npc ? finite(npc.traitrel) : null;
    }

    function selectedFaith(mother, father, fatherIsMC, useMother) {
        var motherFaith = npcFaith(mother);
        var fatherFaith = fatherIsMC ? mcFaith() : npcFaith(father);
        return selectedActual(motherFaith, fatherFaith, useMother);
    }

    function parentSnapshot(npc) {
        if (!npc) return null;
        return typeof setup.raanaParentSnapshot === "function"
            ? setup.raanaParentSnapshot(npc) : npc;
    }

    var ALL_KEYS = [];
    GROUPS.forEach(function (group) {
        group.keys.forEach(function (entry) {
            if (ALL_KEYS.indexOf(entry[0]) < 0) ALL_KEYS.push(entry[0]);
        });
    });
    setup.raanaInheritanceGroupsV1564 = GROUPS.map(function (group) {
        return {id:group.id, label:group.label, keys:group.keys.map(function (entry) { return entry.slice(); })};
    });
    setup.raanaGeneticSkillKeys = ALL_KEYS.slice();

    setup.raanaCreateChildGenetics = function (mother, father, sex) {
        var fatherIsMC = !father;
        var male = Number(sex) === 1;
        var motherRef = npcRef(mother);
        var fatherRef = fatherIsMC ? "MC" : npcRef(father);
        var caps = {};
        var donors = {};
        var faith = null;
        var stageParent = {singing:null, per:null};

        GROUPS.forEach(function (group) {
            var useMother = Math.random() < 0.5;
            donors[group.id] = {
                kind: useMother ? "mother" : "father",
                ref: useMother ? motherRef : fatherRef
            };

            group.keys.forEach(function (entry) {
                var key = entry[0];
                var motherValue = npcPotential(mother, key);
                var fatherValue = parentPotential(father, fatherIsMC, key);
                var value = inheritedBase(motherValue, fatherValue, useMother);
                /* Every inherited numeric statistic independently receives
                   exactly -5, 0 or +5, each with one-third probability. */
                if (value !== null) caps[key] = rounded(value + mutation());
                if (group.id === "artistic" && (key === "singing" || key === "per")) {
                    stageParent[key] = selectedActual(motherValue, fatherValue, useMother);
                }
            });

            if (group.id === "faith") {
                faith = selectedFaith(mother, father, fatherIsMC, useMother);
            }
        });

        var initial = {};
        ["beauty", "int", "dex"].forEach(function (key) {
            if (Object.prototype.hasOwnProperty.call(caps, key)) initial[key] = caps[key];
        });

        return {
            version: 6,
            parents: [motherRef, fatherRef],
            skillParent: "grouped",
            skillParentRef: null,
            bodyParent: male ? "father" : "mother",
            bodyParentRef: male ? fatherRef : motherRef,
            sendoffParentSnapshot: male ? (fatherIsMC ? "MC" : parentSnapshot(father)) : parentSnapshot(mother),
            groupDonors: donors,
            initial: initial,
            faith: faith,
            rawStrength: Object.prototype.hasOwnProperty.call(caps, "str") ? caps.str : null,
            rawStamina: Object.prototype.hasOwnProperty.call(caps, "maxstamina") ? caps.maxstamina : null,
            stageParent: stageParent,
            caps: caps
        };
    };

    function bodyStrengthRule(body) {
        body = Number(body) || 0;
        if (body === 1) return {reference:110, retention:0.25};
        if (body === 2) return {reference:120, retention:0.35};
        if (body >= 3 && body <= 6) return {reference:130, retention:0.50};
        if (body === 7) return {reference:140, retention:0.75};
        if (body === 8) return {reference:150, retention:0.85};
        if (body === 9) return {reference:200, retention:1.00};
        return {reference:130, retention:0.50};
    }

    setup.raanaFinalizeChildInheritanceV1564 = function (child) {
        if (!child || Number(child.raanaGeneticsVersion) < 6 || child.raanaInheritanceFinalizedV1564 === true) return child;
        child.raanaGeneticCaps = child.raanaGeneticCaps || {};
        child.raanaInheritedInitial = child.raanaInheritedInitial || {};
        var body = finite(child.orgbody);
        if (body === null) body = finite(child.body);
        if (body === null) body = 6;

        var dex = finite(child.raanaInheritedInitial.dex);
        if (dex !== null) {
            if (body === 8 && dex > 110) dex = Math.max(110, dex - 10);
            if (body === 9 && dex > 60) dex = Math.max(60, dex - 20);
            dex = rounded(dex);
            child.raanaInheritedInitial.dex = dex;
            child.raanaGeneticCaps.dex = dex;
            child.dex = dex;
        }

        var rawStrength = finite(child.raanaRawGeneticStrengthV1564);
        if (rawStrength === null) rawStrength = finite(child.raanaGeneticCaps.str);
        var strengthRule = bodyStrengthRule(body);
        var bodyBaseline = Math.max(130, strengthRule.reference);
        if (rawStrength !== null) {
            var inheritedStrength = rawStrength;
            if (rawStrength > strengthRule.reference) {
                inheritedStrength = strengthRule.reference +
                    Math.round((rawStrength - strengthRule.reference) * strengthRule.retention);
            }
            child.raanaGeneticCaps.str = rounded(Math.max(bodyBaseline, inheritedStrength));
        } else if (bodyBaseline > 130) {
            child.raanaGeneticCaps.str = bodyBaseline;
        }

        var rawStamina = finite(child.raanaRawGeneticStaminaV1564);
        if (rawStamina === null) rawStamina = finite(child.raanaGeneticCaps.maxstamina);
        if (rawStamina !== null) child.raanaGeneticCaps.maxstamina = rounded(Math.min(130, rawStamina));

        child.raanaInheritanceFinalizedV1564 = true;
        return child;
    };

    function inheritedPotential(child, key) {
        if (!setup.raanaGeneticsEligibleV16150(child) || !child || child.mychild !== true || Number(child.raanaGeneticsVersion) < 6) return null;
        var caps = child.raanaGeneticCaps || {};
        return finite(caps[key]);
    }

    setup.raanaInheritedPotentialV1564 = inheritedPotential;

    setup.raanaClassroomTeacherCapV1564 = function (child, key, teacherCap) {
        teacherCap = Math.max(0, Number(teacherCap) || 0);
        if (!child || child.mychild !== true || Number(child.raanaGeneticsVersion) < 6 ||
                CLASSROOM_KEYS[key] !== true) return teacherCap;
        var vanillaCap = Number(TRAINING_CAPS[key]) || 0;
        var potential = inheritedPotential(child, key);
        var ceiling = potential === null ? vanillaCap : Math.max(vanillaCap, potential);
        return Math.min(teacherCap, ceiling);
    };

    function acrobaticsPenalty(child) {
        var body = finite(child && child.orgbody);
        if (body === null) body = finite(child && child.body);
        if (body === 7) return 2;
        if (body === 8) return 5;
        if (body === 9) return 8;
        return 0;
    }

    function inheritedChance(current, vanillaCap, target) {
        if (current < vanillaCap) {
            return Math.min(15, Math.max(0, Math.floor((target - vanillaCap) / 5)));
        }
        if (current >= target || target <= vanillaCap) return 0;
        var ratio = (target - current) / (target - vanillaCap);
        return Math.max(2, Math.min(30, Math.ceil(1 + 29 * ratio * ratio)));
    }

    setup.raanaInheritedTrainingAttemptV1564 = function (child, key, current, vanillaCap, normalSuccess, route, teacherLimit) {
        current = Number(current) || 0;
        vanillaCap = Number(vanillaCap) || Number(TRAINING_CAPS[key]) || 0;
        normalSuccess = normalSuccess === true;

        if (route === "classroom" && CLASSROOM_KEYS[key] !== true) {
            return {success:normalSuccess, genetic:false, chance:0, target:null};
        }

        var potential = inheritedPotential(child, key);
        if (potential === null) {
            return {success:normalSuccess, genetic:false, chance:0, target:potential};
        }
        if (potential <= vanillaCap) {
            if ((route === "mc" || route === "classroom") && current >= vanillaCap) {
                return {success:false, genetic:false, chance:0, target:vanillaCap};
            }
            return {success:normalSuccess, genetic:false, chance:0, target:vanillaCap};
        }

        var target = potential;
        if (route === "classroom") {
            var teacher = finite(teacherLimit);
            if (teacher === null || teacher <= current) {
                return {success:false, genetic:true, chance:0, target:teacher};
            }
            target = Math.min(target, teacher);
        }
        if (current >= target) return {success:false, genetic:true, chance:0, target:target};

        if (current < vanillaCap && normalSuccess) {
            return {success:true, genetic:false, chance:0, target:target};
        }

        var chance = inheritedChance(current, vanillaCap, target);
        if (key === "acro" && chance > 0) chance = Math.max(1, chance - acrobaticsPenalty(child));
        var success = chance > 0 && Math.random() * 100 < chance;
        return {success:success, genetic:true, chance:chance, target:target};
    };

    setup.raanaInheritedClampV1564 = function (child, key, value, vanillaCap) {
        var potential = inheritedPotential(child, key);
        vanillaCap = Number(vanillaCap) || Number(TRAINING_CAPS[key]) || 0;
        if (potential === null || potential <= vanillaCap) return value;
        return Math.min(Number(value) || 0, potential);
    };

    function findNpcByActnpc(actnpc) {
        var V = State.variables || {};
        var root = V.npc || {};
        var keys = Object.keys(root);
        for (var i = 0; i < keys.length; i += 1) {
            var npc = root[keys[i]];
            if (npc && Number(npc.actnpc) === Number(actnpc)) return npc;
        }
        return null;
    }

    setup.raanaChildCombatCritCapV1564 = function (actnpc, key) {
        var npc = findNpcByActnpc(actnpc);
        var potential = inheritedPotential(npc, key);
        return potential !== null && potential > 150 ? potential : 150;
    };

    setup.raanaChildStageProdigyBirthdayV1564 = function (child) {
        if (!child || child.mychild !== true || !child.raanaStageParentStatsV1564) return null;
        if (Number(child.age) !== 15 || child.raanaStageProdigyResolvedV1564 === true) return null;
        child.raanaStageProdigyResolvedV1564 = true;
        if (Number(child.traitgstar) >= 51) return {chance:0, success:true, existing:true};

        var parent = child.raanaStageParentStatsV1564 || {};
        var childCount = (Number(child.singing) >= 80 ? 1 : 0) + (Number(child.per) >= 80 ? 1 : 0);
        var parentCount = (Number(parent.singing) >= 110 ? 1 : 0) + (Number(parent.per) >= 110 ? 1 : 0);
        if (childCount < 1 || parentCount < 1) return {chance:0, success:false};

        var total = childCount + parentCount;
        var chance = total >= 4 ? 95 : (total === 3 ? 75 : 50);
        var success = Math.random() * 100 < chance;
        if (success) child.traitgstar = 100;
        child.raanaStageProdigyRollV1564 = {chance:chance, success:success, conditions:total};
        return child.raanaStageProdigyRollV1564;
    };

    function parentName(child, kind) {
        var value = kind === "mother" ? child.mother : child.father;
        if (typeof value === "string" && value.trim().length) return value.trim();
        return kind === "mother" ? "Mother" : "Father";
    }

    function role(kind) {
        return kind === "mother" ? "Mother" : (kind === "father" ? "Father" : "Legacy");
    }

    setup.raanaChildInheritancePreview = function (child) {
        if (!child) return null;
        if (typeof setup.raanaEnsureChildGenetics === "function") setup.raanaEnsureChildGenetics(child);
        var caps = child.raanaGeneticCaps || {};
        var donors = child.raanaGroupDonors || {};
        var lines = [];
        GROUPS.forEach(function (group) {
            var donor = donors[group.id] || {};
            var values = [];
            group.keys.forEach(function (entry) {
                var value = finite(caps[entry[0]]);
                if (value !== null) values.push(entry[1] + " " + Math.round(value));
            });
            if (group.id === "faith" && child.raanaInheritedFaith !== undefined && child.raanaInheritedFaith !== null) {
                values.push("Religion " + Math.round(Number(child.raanaInheritedFaith) || 0));
            }
            if (!values.length) return;
            lines.push("''" + group.label.toUpperCase() + ":'' " +
                role(donor.kind) + " - " + parentName(child, donor.kind) +
                " | " + values.join(", "));
        });
        return {groupsText: lines.length ? lines.join("<br>") : "No inherited potential recorded"};
    };
}());

/* RAANA CLASSROOM ORDINARY OVERCAP V15.65 */
(function () {
    "use strict";

    /* These are the practical repeatable-training ceilings agreed for the
       Classroom subjects.  A missing subject deliberately falls back to 130,
       preserving the former generic high-stat threshold. */
    var PRACTICAL_CAPS = {
        domestic:130, garden:130, discipline:130,
        tech:130, aca:130, int:130,
        admin:130, survival:120, med:130, dex:130,
        likesadist:100, oralxp:100, charisma:100
    };

    /* Only these subjects can replace the ordinary curve with V15.64's
       inherited curve. */
    var INHERITED_CLASSROOM_KEYS = {
        domestic:true, garden:true, tech:true, aca:true,
        admin:true, survival:true, med:true, charisma:true
    };

    setup.raanaClassroomPracticalCapV1565 = function (key) {
        return Object.prototype.hasOwnProperty.call(PRACTICAL_CAPS, key)
            ? PRACTICAL_CAPS[key] : 130;
    };

    setup.raanaClassroomOrdinaryOvercapChanceV1565 = function (student, key, current, chance) {
        current = Math.max(0, Number(current) || 0);
        chance = Math.max(0, Number(chance) || 0);
        var cap = setup.raanaClassroomPracticalCapV1565(key);
        if (current < cap || chance <= 0) return chance;

        /* A new child with an inherited potential above the practical ceiling
           is resolved by the stronger genetic curve after this normal roll.
           Do not subject that route to the ordinary-NPC ceiling. */
        var potential = null;
        if (student && student.mychild === true && Number(student.raanaGeneticsVersion) >= 6 &&
                INHERITED_CLASSROOM_KEYS[key] === true &&
                typeof setup.raanaInheritedPotentialV1564 === "function") {
            potential = Number(setup.raanaInheritedPotentialV1564(student, key));
            if (Number.isFinite(potential) && potential > cap) return chance;
        }

        var excess = current - cap;
        var ceiling = excess <= 9 ? 1 : (excess <= 24 ? 0.5 : 0.25);
        return Math.min(chance, ceiling);
    };
}());

/* RAANA CHILD NOBILITY INHERITANCE V15.66 */
(function () {
    "use strict";

    function num(value) {
        var number = Number(value);
        return Number.isFinite(number) ? number : 0;
    }

    function nobleValue(npc) {
        return npc && npc !== "MC" ? Math.max(0, num(npc.traitnobi)) : 0;
    }

    function allNpc() {
        var V = State.variables || {};
        return V.npc || {};
    }

    function npcByRef(ref, excludeNpc) {
        if (!ref || ref === "MC") return null;
        var found = typeof setup.raanaFindNpcByRefV14 === "function"
            ? setup.raanaFindNpcByRefV14(ref) : null;
        if (found && found !== excludeNpc) return found;

        var table = allNpc();
        if (typeof ref === "string" && /^av\d+$/.test(ref) && table[ref] && table[ref] !== excludeNpc) {
            return table[ref];
        }
        var keys = Object.keys(table);
        for (var i = 0; i < keys.length; i += 1) {
            var npc = table[keys[i]];
            if (!npc || npc === excludeNpc) continue;
            if (npc.raanaLineageId === ref) return npc;
        }
        return null;
    }

    function uniqueNpcByName(name, excludeNpc) {
        if (typeof name !== "string" || !name.length) return null;
        var table = allNpc();
        var keys = Object.keys(table);
        var found = null;
        for (var i = 0; i < keys.length; i += 1) {
            var npc = table[keys[i]];
            if (!npc || npc === excludeNpc || npc.girlname !== name) continue;
            if (found) return null;
            found = npc;
        }
        return found;
    }

    function isMcName(name) {
        var V = State.variables || {};
        return name === "MC" || name === V.pcFirstName || name === V.pcLastName;
    }

    function inheritedNobility(mother, father) {
        return Math.max(nobleValue(mother), nobleValue(father));
    }

    var previousCreate = setup.raanaCreateChildGenetics;
    if (typeof previousCreate !== "function") {
        throw new Error("V15.66 child Nobility requires the child genetics engine");
    }
    setup.raanaCreateChildGenetics = function (mother, father, sex) {
        var genetics = previousCreate(mother, father, sex);
        genetics.nobility = inheritedNobility(mother, father);
        return genetics;
    };

    setup.raanaEnsureChildNobilityV1566 = function (child) {
        if (!child || child.mychild !== true || !setup.raanaExpandedEnabledV1677("children")) return child;
        if (child.raanaNobilityInheritanceResolvedV1566 === true) return child;

        var inherited = Math.max(
            nobleValue(child),
            Math.max(0, num(child.raanaInheritedNobilityV1566))
        );
        var refs = Array.isArray(child.raanaParents) ? child.raanaParents : [];
        var mother = npcByRef(refs[0], child) || uniqueNpcByName(child.mother, child);
        var father = null;
        if (refs[1] !== "MC" && !isMcName(child.father)) {
            father = npcByRef(refs[1], child) || uniqueNpcByName(child.father, child);
        }
        inherited = Math.max(inherited, inheritedNobility(mother, father));

        child.raanaInheritedNobilityV1566 = inherited;
        if (inherited >= 1) child.traitnobi = inherited;
        child.raanaNobilityInheritanceResolvedV1566 = true;
        return child;
    };

    var previousEnsure = setup.raanaEnsureChildGenetics;
    setup.raanaEnsureChildGenetics = function (child) {
        if (typeof previousEnsure === "function") previousEnsure(child);
        return setup.raanaEnsureChildNobilityV1566(child);
    };

    function loyaltyKey(id) {
        var map = {
            kymanto:"kymanto", cyker:"cyker", whitehaven:"whitehaven",
            catholic:"catholic", caliphate:"caliphate", aesir:"aesir",
            preacher:"preacher", underworld:"underworld", carozza:"carozza"
        };
        return map[id] || null;
    }

    function loyaltyLabel(id) {
        var map = {
            kymanto:"Kymanto", cyker:"Cyker", whitehaven:"Whitehaven Academy",
            catholic:"Catholic", caliphate:"Caliphate", aesir:"Aesir",
            preacher:"Preacher", underworld:"Underworld", carozza:"Carozza"
        };
        return map[id] || null;
    }

    setup.raanaChildSendoffNobleBonusV1566 = function (child, id, average) {
        setup.raanaEnsureChildNobilityV1566(child);
        return nobleValue(child) >= 1 && loyaltyKey(id) ? 1 : 0;
    };

    var previousPreview = setup.raanaChildSendoffDiplomacyPreview;
    if (typeof previousPreview !== "function") {
        throw new Error("V15.66 noble send-off requires the Loyalty preview engine");
    }
    setup.raanaChildSendoffDiplomacyPreview = function (id, average, child) {
        var text = previousPreview(id, average);
        var bonus = child ? setup.raanaChildSendoffNobleBonusV1566(child, id, average) : 0;
        if (bonus < 1) return text;
        var base = num(setup.raanaChildSendoffLoyaltyGain(average));
        if (base < 1) return loyaltyLabel(id) + " Loyalty +" + bonus;
        return text.replace("Loyalty +" + base, "Loyalty +" + (base + bonus));
    };

    var previousApply = setup.raanaApplyChildSendoff;
    if (typeof previousApply !== "function") {
        throw new Error("V15.66 noble send-off requires the child send-off engine");
    }
    setup.raanaApplyChildSendoff = function (child, id) {
        setup.raanaEnsureChildNobilityV1566(child);
        var bonus = setup.raanaChildSendoffNobleBonusV1566(child, id,
            setup.raanaChildSendoffProfile(child, id).average);
        var result = previousApply(child, id);
        var key = loyaltyKey(id);
        result.nobleLoyaltyBonus = bonus;
        if (bonus >= 1 && key) {
            setup.raanaLoyaltyChange(key, bonus);
            result.loyaltyGain = num(result.loyaltyGain) + bonus;
            result.loyaltyApplied = true;
        }
        result.loyaltyText = setup.raanaChildSendoffDiplomacyPreview(id, result.average, child);
        return result;
    };
}());



/* RAANA STREET CRIMINAL CONTROL V15.54 */
(function () {
    "use strict";
    setup.raanaStreetCriminalApplyControl = function () {
        var V = State.variables;
        var reportDay = Number(V.raanaStreetReportDay);
        if (!isFinite(reportDay) || reportDay !== Number(V.days)) return 0;
        if (Number(V.raanaStreetControlAppliedDay) === reportDay) return 0;
        var delta = Number(V.raanaStreetControlPending);
        if (!isFinite(delta)) delta = 0;
        if (V.faction && V.faction.ikaanos) {
            V.faction.ikaanos.control = Math.max(0, Number(V.faction.ikaanos.control || 0) + delta);
        }
        V.raanaStreetControlAppliedDay = reportDay;
        V.raanaStreetControlPending = 0;
        return delta;
    };
}());



/* RAANA NEIGHBOR HOUSE STATE V16.09 */
(function () {
    "use strict";

    setup.raanaNeighborEnsureV1600 = function () {
        var V = State.variables;
        if (!V.raanaNeighbor || typeof V.raanaNeighbor !== "object") V.raanaNeighbor = {};
        var N = V.raanaNeighbor;
        if (Number(N.schema) !== 6) N.schema = 6;
        if (typeof N.raidStarted !== "boolean") N.raidStarted = false;
        if (typeof N.raidWon !== "boolean") N.raidWon = false;
        if (typeof N.raidPending !== "boolean") N.raidPending = false;
        if (typeof N.raidDefeated !== "boolean") N.raidDefeated = false;
        if (!Number.isFinite(Number(N.raidAttempt))) N.raidAttempt = 0;
        if (!Number.isFinite(Number(N.raidStrength))) N.raidStrength = 0;
        if (!Number.isFinite(Number(N.nextRaidDay))) N.nextRaidDay = -1;
        if (!Number.isFinite(Number(N.nextRaidStrength))) N.nextRaidStrength = 0;
        if (typeof N.raidKind !== "string") N.raidKind = "";
        if (typeof N.nextRaidKind !== "string") N.nextRaidKind = "";
        if (!Number.isFinite(Number(N.occupationRaidInterval))) N.occupationRaidInterval = 7;
        N.occupationRaidInterval = Math.max(1, Math.min(7, Math.floor(Number(N.occupationRaidInterval) || 7)));
        if (!Array.isArray(N.kidnappedActnpcs)) N.kidnappedActnpcs = [];
        if (typeof N.assaultActive !== "boolean") N.assaultActive = false;
        if (!Number.isFinite(Number(N.wall))) N.wall = 0;
        if (!Number.isFinite(Number(N.inner1))) N.inner1 = 0;
        if (!Number.isFinite(Number(N.inner2))) N.inner2 = 0;
        if (!Number.isFinite(Number(N.boss))) N.boss = 0;
        if (typeof N.houseUnlocked !== "boolean") N.houseUnlocked = false;
        if (typeof N.ambushPending !== "boolean") N.ambushPending = false;
        if (typeof N.ambushDefeated !== "boolean") N.ambushDefeated = false;
        if (typeof N.blockedNoCaptain !== "boolean") N.blockedNoCaptain = false;
        if (!Number.isFinite(Number(N.lastRaidDay))) N.lastRaidDay = -999999;
        return N;
    };

    /* Eligibility for the first Urban Titan raid. Once eligible, the first raid
       triggers automatically; later raids use the outcome-driven schedule below. */
    setup.raanaNeighborEligibleV1600 = function () {
        var V = State.variables;
        if (!setup.raanaExpandedEnabledV1677('urban')) return false;
        var days = Number(V.days) || 0;
        var control = V.faction && V.faction.ikaanos ? Number(V.faction.ikaanos.control) : 100;
        var heloDefeated = V.anta1 && Number(V.anta1.state) === -1;
        return days >= 360 && control <= 5 && heloDefeated;
    };

    /* The Guard Captain is a narrative character, never a Household NPC.
       Do not gate the quest on the availability of a job assignment. */
    setup.raanaNeighborGuardCaptainV1600 = function () {
        return { girlname: "Guard Captain" };
    };

    setup.raanaNeighborRaidCooldownReadyV1600 = function () {
        var V = State.variables;
        var N = setup.raanaNeighborEnsureV1600();
        if (N.raidStarted !== true) return setup.raanaNeighborEligibleV1600();
        return N.houseUnlocked !== true && Number(N.nextRaidDay) >= 0 && (Number(V.days) || 0) >= Number(N.nextRaidDay);
    };

    function raanaNeighborRandInt(a,b) {
        return Math.floor(Math.random() * (b-a+1)) + a;
    }

    /* Pick only a living female vanilla Slave that still occupies a normal
       Household slot. Active followers and Outpost personnel are not physically
       in the House and are excluded. Already kidnapped NPCs are never selected. */
    setup.raanaNeighborKidnapCandidateV1607 = function () {
        var V = State.variables;
        if (!V || !V.npc || !Array.isArray(V.slot)) return null;
        var keys = Object.keys(V.npc), candidates = [];
        var last = Math.min(128, V.slot.length - 1);
        for (var slot = 1; slot <= last; slot++) {
            var oneBased = Number(V.slot[slot]);
            if (!Number.isFinite(oneBased) || oneBased < 1) continue;
            var key = keys[oneBased - 1], npc = key ? V.npc[key] : null;
            if (!npc || Number(npc.state) < 1 || Number(npc.sex) !== 0 || Number(npc.status) !== 2) continue;
            if (npc.raanaTitanKidnapped === true) continue;
            var day = Number(npc.dayblock) || 0;
            if (day === 999 || day === 703 || day === 704) continue;
            candidates.push({key:key,npc:npc,slot:slot});
        }
        if (candidates.length < 1) return null;
        return candidates[raanaNeighborRandInt(0,candidates.length-1)];
    };

    setup.raanaNeighborKidnapOneV1607 = function () {
        var V = State.variables, N = setup.raanaNeighborEnsureV1600();
        var pick = setup.raanaNeighborKidnapCandidateV1607();
        if (!pick) return null;
        var npc = pick.npc;
        npc.raanaTitanKidnapped = true;
        npc.raanaTitanKidnappedDay = Math.floor(Number(V.days) || 0);
        npc.raanaTitanKidnappedPrevState = Number(npc.state);
        npc.raanaTitanKidnappedPrevDayblock = Number(npc.dayblock) || 0;
        npc.raanaTitanKidnappedPrevBusy = Number(npc.busy) || 0;
        npc.raanaTitanKidnappedPrevProgram = Number(npc.program) || 0;
        npc.raanaTitanKidnappedPrevTeacher = Number(npc.teacher) || 0;
        /* The Twine daily hook finalizes the removal from her current job through
           vanilla MasterChange before assigning the custom absent state. */
        npc.raanaTitanKidnapNeedsFinalize = true;
        var act = Number(npc.actnpc);
        if (Number.isFinite(act) && N.kidnappedActnpcs.indexOf(act) < 0) N.kidnappedActnpcs.push(act);
        return {key:pick.key,actnpc:act,slot:pick.slot,name:String(npc.girlname||"Unnamed captive") + (npc.last ? " " + String(npc.last) : "")};
    };

    setup.raanaNeighborForgetKidnappedV1607 = function (actnpc) {
        var N = setup.raanaNeighborEnsureV1600(), act = Number(actnpc);
        N.kidnappedActnpcs = N.kidnappedActnpcs.filter(function(x){ return Number(x) !== act; });
        return N;
    };

    setup.raanaNeighborRaidDailyTickV1607 = function () {
        var V = State.variables, N = setup.raanaNeighborEnsureV1600();
        if (!setup.raanaExpandedEnabledV1677('urban')) return null;
        if (!V || N.houseUnlocked === true) return null;
        if (N.raidPending === true) return N;
        var day = Math.floor(Number(V.days) || 0);

        /* First valid night is guaranteed: no probability roll. */
        if (N.raidStarted !== true) {
            if (setup.raanaNeighborEligibleV1600() !== true) return null;
            N.raidStarted = true;
            N.raidPending = true;
            N.raidDefeated = false;
            N.raidAttempt = 1;
            N.raidKind = "initial";
            /* RAANA URBAN TITANS INITIAL POWER 350-450 V16.68 */
            N.raidStrength = raanaNeighborRandInt(350,450);
            N.lastRaidDay = day;
            return N;
        }

        /* V16.09: the next raid is outcome-driven. A defeat schedules a weaker
           return in 14 days. A successful defence while the neighboring building
           remains occupied schedules a stronger raid, with cadence accelerating
           from 7 days toward the one-day floor. */
        if (Number(N.nextRaidDay) >= 0 && day >= Number(N.nextRaidDay)) {
            N.raidPending = true;
            N.raidAttempt = Math.max(1, Number(N.raidAttempt) || 1) + 1;
            N.raidKind = String(N.nextRaidKind || (N.raidDefeated === true ? "defeat" : "occupation"));
            N.raidStrength = Number(N.nextRaidStrength);
            N.lastRaidDay = day;
            N.nextRaidDay = -1;
            N.nextRaidStrength = 0;
            N.nextRaidKind = "";
            return N;
        }
        return null;
    };

    setup.raanaNeighborRaidPendingV1607 = function () {
        return setup.raanaNeighborEnsureV1600().raidPending === true;
    };

    setup.raanaNeighborRaidResolvePendingV1607 = function () {
        var V = State.variables, N = setup.raanaNeighborEnsureV1600();
        if (!V || N.raidPending !== true) return null;
        var strength = Number(N.raidStrength);
        if (!Number.isFinite(strength)) strength = 0;
        var defence = (typeof setup.raanaFactionAttackDefence === "function") ? setup.raanaFactionAttackDefence() : {guards:0,walls:0,total:0};
        var repelled = Number(defence.total) >= strength;
        var raidKind = String(N.raidKind || (Number(N.raidAttempt) <= 1 ? "initial" : "defeat"));
        var report = {
            neighborRaid:true, day:Math.floor(Number(V.days)||0), attempt:Number(N.raidAttempt)||1, raidKind:raidKind,
            attackerName:"Urban Titans", raidStrength:strength, defence:defence, repelled:repelled,
            cashBefore:Math.max(0,Number(V.cash)||0), cashLost:0, cashAfter:Math.max(0,Number(V.cash)||0),
            goldBefore:Math.max(0,Number(V.gold)||0), goldLost:0, goldAfter:Math.max(0,Number(V.gold)||0),
            kidnapped:null, nextRaidDay:null, nextRaidStrength:null, nextRaidKind:null, nextRaidInterval:null, loot:null
        };
        N.raidPending = false;

        if (repelled) {
            var firstVictory = N.raidWon !== true;
            N.raidWon = true;
            N.raidDefeated = false;
            if (firstVictory) setup.raanaNeighborArmAmbushV1600();

            if (N.houseUnlocked !== true) {
                var interval = Math.max(1, Math.min(7, Math.floor(Number(N.occupationRaidInterval) || 7)));
                N.nextRaidDay = report.day + interval;
                N.nextRaidStrength = strength + 50;
                N.nextRaidKind = "occupation";
                report.nextRaidDay = N.nextRaidDay;
                report.nextRaidStrength = N.nextRaidStrength;
                report.nextRaidKind = N.nextRaidKind;
                report.nextRaidInterval = interval;
                N.occupationRaidInterval = Math.max(1, interval - 1);
            } else {
                N.nextRaidDay = -1;
                N.nextRaidStrength = 0;
                N.nextRaidKind = "";
            }
        } else {
            report.cashLost = Math.floor(report.cashBefore * 0.50);
            report.goldLost = Math.floor(report.goldBefore * 0.50);
            V.cash = Math.max(0, report.cashBefore - report.cashLost);
            V.gold = Math.max(0, report.goldBefore - report.goldLost);
            report.cashAfter = Math.max(0,Number(V.cash)||0);
            report.goldAfter = Math.max(0,Number(V.gold)||0);
            report.kidnapped = setup.raanaNeighborKidnapOneV1607();
            N.raidDefeated = true;
            N.lastRaidDay = report.day;
            N.nextRaidDay = report.day + 14;
            /* Confirmed defeat loop: no floor. Every defeat subtracts another 50 Power. */
            N.nextRaidStrength = strength - 50;
            N.nextRaidKind = "defeat";
            report.nextRaidDay = N.nextRaidDay;
            report.nextRaidStrength = N.nextRaidStrength;
            report.nextRaidKind = N.nextRaidKind;
            report.nextRaidInterval = 14;
        }

        N.lastRaidReport = report;
        if (typeof setup.raanaGlobalEventPushHouseAttack === "function") {
            var ev = setup.raanaGlobalEventPushHouseAttack({
                attackerName:"Urban Titans", damage:0, before:0, after:0,
                text:"Urban Titans launched a coordinated assault on Redhaven North and your House."
            });
            if (ev) {
                Object.keys(report).forEach(function(k){ ev[k]=report[k]; });
                ev.neighborRaid = true;
                ev.image = repelled
                    ? "Mods/HouseWars/titan/urban_titans_raid_victory.png"
                    : "Mods/HouseWars/titan/urban_titans_raid_victory.png";
            }
        }
        return report;
    };

    /* Story-chain helpers. */
    setup.raanaNeighborStartAssaultV1600 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        N.assaultActive = true;
        N.wall = 1;
        N.inner1 = 1;
        N.inner2 = 1;
        N.boss = 1;
        N.houseUnlocked = false;
        N.blockedNoCaptain = false;
        return N;
    };

    setup.raanaNeighborClearOccupationRaidsV1609 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        N.nextRaidDay = -1;
        N.nextRaidStrength = 0;
        N.nextRaidKind = "";
        N.raidPending = false;
        return N;
    };

    setup.raanaNeighborArmAmbushV1600 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        N.ambushPending = true;
        N.ambushDefeated = false;
        return N;
    };

    /* Confirmed chain gate: after the scripted ambush, the neighboring-house
       assault exists only if a real vanilla Guard Captain is currently assigned. */
    setup.raanaNeighborAfterAmbushVictoryV1604 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        N.ambushPending = false;
        N.ambushDefeated = true;
        var captain = setup.raanaNeighborGuardCaptainV1600();
        N.blockedNoCaptain = !captain;
        return captain;
    };

    /* V16.06 - persistent First Titan profile.  Stats are composed from several
       independent rolls plus one of the three confirmed variants, so extreme
       simultaneous maxima remain rare.  Avatar IDs are the female vanilla-captive
       pool entries whose vanilla body mapping is Petite (body 2). */
    setup.raanaNeighborFirstTitanV1606 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        if (N.firstTitan && Number(N.firstTitan.schema) === 1) return N.firstTitan;
        function roll(a,b){ return a + Math.floor(Math.random() * (b-a+1)); }
        function clamp(v,a,b){ return Math.max(a,Math.min(b,Math.round(v))); }
        function pct(n){ return roll(1,100) <= n ? 100 : 0; }
        var variants = ["Ghost Blade","Blood Queen","Cold Commander"];
        var variant = variants[roll(0,2)];
        var ghost = variant === "Ghost Blade", blood = variant === "Blood Queen", cold = variant === "Cold Commander";
        var beautyBeforeScar = clamp(75 + roll(0,45) + roll(0,45) + roll(0,45),75,210);
        var F = {
            schema:1,
            variant:variant,
            firstName:"Lara", lastName:"Veyr",
            girlid:[102,103,104,105,107,108,109,110,111,112,113,114,115,192,194][roll(0,14)],
            age:roll(18,20), body:2, height:roll(152,160), weight:roll(43,51),
            willpower:clamp(70+roll(0,10)+roll(0,10)+(cold?roll(0,10):roll(0,5)),70,100),
            kind:0,
            discipline:clamp(105+roll(0,8)+roll(0,8)+(cold?roll(0,9):roll(0,5)),105,130),
            int:clamp(30+roll(0,10)+roll(0,10)+roll(0,10),30,60),
            dex:clamp(130+roll(0,20)+roll(0,20)+(ghost?roll(0,30):roll(0,15)),130,200),
            str:clamp(70+roll(0,10)+roll(0,10)+(blood?roll(0,20):roll(0,10)),70,110),
            beautyBeforeScar:beautyBeforeScar,
            beauty:clamp(beautyBeforeScar-10,65,200),
            charisma:clamp(60+roll(0,20)+roll(0,20)+(cold?roll(0,20):roll(0,10)),60,120),
            maxstamina:clamp(100+roll(0,10)+roll(0,10)+roll(0,10),100,130),
            admin:clamp(50+roll(0,15)+roll(0,15)+(cold?roll(0,20):roll(0,10)),50,100),
            tech:clamp(roll(0,3)+roll(0,3)+roll(0,4),0,10),
            occult:clamp(20+roll(0,10)+roll(0,10)+roll(0,10),20,50),
            melee:clamp(130+roll(0,20)+roll(0,20)+(blood?roll(0,30):roll(0,15)),130,200),
            ranged:clamp(roll(0,3)+roll(0,3)+roll(0,4),0,10),
            acro:clamp(70+roll(0,10)+roll(0,10)+(ghost?roll(0,20):roll(0,10)),70,110),
            survival:clamp(90+roll(0,20)+roll(0,20)+(ghost?roll(0,20):roll(0,10)),90,150),
            likesadist:clamp(50+roll(0,8)+roll(0,8)+(blood?roll(0,9):roll(0,5)),50,75),
            lesbian:100, devotion:130,
            warfame:clamp(300+roll(0,100)+roll(0,100)+roll(0,100),300,600),
            prest:clamp(30+roll(0,20)+roll(0,20)+roll(0,30),30,100), prostscore:0, taint:0,
            pussyxp:clamp(50+roll(0,17)+roll(0,17)+roll(0,16),50,100),
            analxp:100, oralxp:clamp(50+roll(0,17)+roll(0,17)+roll(0,16),50,100),
            deepxp:0, kissingxp:clamp(50+roll(0,17)+roll(0,17)+roll(0,16),50,100),
            likepussy:100, likeanal:100, likeoral:100,
            traitanal:pct(75), traitdom:pct(75), traitsize:pct(20), traitun:pct(20),
            traitdead:clamp(20+roll(0,15)+roll(0,15)+(blood?roll(0,10):roll(0,5)),20,60),
            traitman:clamp(50+roll(0,25)+roll(0,25),50,100),
            traitaggro:clamp(roll(0,34)+roll(0,33)+roll(0,33),25,100)
        };
        F.maxhealth = Math.round((F.maxstamina + F.str + 10) / 2 + 125);
        N.firstTitan = F;
        return F;
    };

    /* RAANA VERA KESTREL PROFILE V16.17: single persistent additive roll. */
    setup.raanaVeraKestrelV1617 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        if (N.veraKestrel && N.veraKestrel.schema === 1) return N.veraKestrel;
        var D = {"base_stats":{"willpower":{"min":66,"max":89},"kindness":{"min":0,"max":0},"discipline":{"min":16,"max":36},"intelligence":{"min":44,"max":57},"dexterity":{"min":150,"max":150},"strength":{"min":80,"max":80},"beauty":{"min":25,"max":65},"charisma":{"min":13,"max":43},"max_stamina":{"min":130,"max":130},"academics":{"min":10,"max":30},"administration":{"min":10,"max":10},"medicine":{"min":10,"max":10},"tech":{"min":39,"max":69},"occult":{"min":23,"max":48},"melee":{"min":130,"max":130},"ranged":{"min":150,"max":150},"domestic":{"min":5,"max":5},"acrobatics":{"min":60,"max":84},"dancing":{"min":5,"max":5},"performance":{"min":5,"max":5},"singing":{"min":5,"max":50},"gardening":{"min":0,"max":30},"survival":{"min":104,"max":116},"corruption":{"min":19,"max":59},"lesbian_devotion":{"min":50,"max":50},"devotion":{"min":0,"max":80},"fame":{"min":84,"max":225},"prestige":{"min":0,"max":0},"notoriety":{"min":8,"max":28},"vaginal_skill":{"min":50,"max":100},"anal_proficiency":{"min":50,"max":100},"oral_skill":{"min":10,"max":50},"deepthroat_skill":{"min":0,"max":0},"kissing_skill":{"min":50,"max":100},"like_vaginal":{"min":0,"max":0},"like_anal":{"min":100,"max":100},"like_oral":{"min":0,"max":50},"taint":{"min":0,"max":0}},"stat_variable_map":{"willpower":"ran_willpower","kindness":"ran_kind","discipline":"ran_discipline","intelligence":"ran_int","dexterity":"ran_dex","strength":"ran_str","beauty":"ran_beauty","charisma":"ran_charisma","max_stamina":"ran_maxstamina","academics":"ran_aca","administration":"ran_admin","medicine":"ran_med","tech":"ran_tech","occult":"ran_occult","melee":"ran_melee","ranged":"ran_ranged","domestic":"ran_domestic","acrobatics":"ran_acro","dancing":"ran_dancing","performance":"ran_per","singing":"ran_singing","gardening":"ran_garden","survival":"ran_survival","corruption":"ran_likesadist","lesbian_devotion":"ran_lesbian","devotion":"ran_devotion","fame":"ran_warfame","prestige":"ran_prest","notoriety":"ran_prostscore","taint":"ran_taint","vaginal_skill":"ran_pussyxp","anal_proficiency":"ran_analxp","oral_skill":"ran_oralxp","deepthroat_skill":"ran_deepxp","kissing_skill":"ran_kissingxp","like_vaginal":"ran_likepussy","like_anal":"ran_likeanal","like_oral":"ran_likeoral"},"family":{"mode":"custom","vanilla_allowed":[],"custom":[{"id":"vera_family_fixed","name":"Born to an Urban Titan and a captive","biography_ref":"background.family_background","stats":{"willpower":5,"discipline":-2,"intelligence":2,"tech":3,"survival":6,"corruption":6,"fame":5,"notoriety":2}}]},"childhood":{"mode":"custom","vanilla_allowed":[],"custom":[{"id":"vera_childhood_fixed","name":"Raised among the Urban Titans","biography_ref":"background.childhood","stats":{"willpower":12,"discipline":-4,"intelligence":6,"tech":12,"acrobatics":12,"survival":22,"corruption":10,"fame":15,"beauty":-5,"charisma":-3,"occult":2}}]},"variants":{"mode":"custom","vanilla_allowed":[],"custom":[{"id":"vera_marksmanship","name":"Precise Killer","weight":1,"sex":"female","age":{"min":null,"max":null},"stats":{"tech":{"add":-3},"survival":{"add":-2},"intelligence":{"add":-2},"acrobatics":{"add":1},"fame":{"add":5}},"traits":[],"biography":"","personal_comment":""},{"id":"vera_survivor","name":"Street Predator","weight":1,"sex":"female","age":{"min":null,"max":null},"stats":{"tech":{"add":-4},"survival":{"add":5},"intelligence":{"add":1},"acrobatics":{"add":4},"fame":{"add":0},"willpower":{"add":4}},"traits":[],"biography":"","personal_comment":""},{"id":"vera_technician","name":"Plasma Specialist","weight":1,"sex":"female","age":{"min":null,"max":null},"stats":{"tech":{"add":6},"survival":{"add":-2},"intelligence":{"add":5},"acrobatics":{"add":-2},"fame":{"add":-4},"willpower":{"add":-3}},"traits":[],"biography":"","personal_comment":""}]},"target_final_stats":{"willpower":{"min":80,"max":110},"kindness":{"min":0,"max":0},"discipline":{"min":10,"max":30},"intelligence":{"min":50,"max":70},"dexterity":{"min":150,"max":150},"strength":{"min":80,"max":80},"beauty":{"min":20,"max":60},"charisma":{"min":10,"max":40},"max_stamina":{"min":130,"max":130},"academics":{"min":10,"max":30},"administration":{"min":10,"max":10},"medicine":{"min":10,"max":10},"tech":{"min":50,"max":90},"occult":{"min":25,"max":50},"melee":{"min":130,"max":130},"ranged":{"min":150,"max":150},"domestic":{"min":5,"max":5},"acrobatics":{"min":70,"max":100},"dancing":{"min":5,"max":5},"performance":{"min":5,"max":5},"singing":{"min":5,"max":50},"gardening":{"min":0,"max":30},"survival":{"min":130,"max":149},"corruption":{"min":35,"max":75},"lesbian_devotion":{"min":50,"max":50},"devotion":{"min":0,"max":80},"fame":{"min":100,"max":250},"prestige":{"min":0,"max":0},"notoriety":{"min":10,"max":30},"vaginal_skill":{"min":50,"max":100},"anal_proficiency":{"min":50,"max":100},"oral_skill":{"min":10,"max":50},"deepthroat_skill":{"min":0,"max":0},"kissing_skill":{"min":50,"max":100},"like_vaginal":{"min":0,"max":0},"like_anal":{"min":100,"max":100},"like_oral":{"min":0,"max":50},"taint":{"min":0,"max":0}}};
        function roll(a,b){ return a + Math.floor(Math.random()*(b-a+1)); }
        var options = D.variants.custom;
        var variant = options[roll(0,options.length-1)];
        var fam = D.family.custom[0].stats;
        var child = D.childhood.custom[0].stats;
        var F = {schema:1, firstName:'Vera', lastName:'Kestrel', variant:variant.name,
            age:roll(20,22), girlid:0, body:0, stats:{}};
        var portraits=[100,101,103,104,111];
        F.girlid=portraits[roll(0,portraits.length-1)];
        F.body=(F.girlid===100 || F.girlid===101)?1:2;
        F.height=F.body===1?roll(145,154):roll(152,161);
        F.weight=F.body===1?roll(38,47):roll(43,52);
        Object.keys(D.base_stats).forEach(function(stat){
            var R=D.base_stats[stat], V=(variant.stats[stat]||{}).add||0;
            var result=roll(R.min,R.max)+(fam[stat]||0)+(child[stat]||0)+V;
            var T=D.target_final_stats[stat];
            if (!T || result<T.min || result>T.max) throw new Error('Vera Kestrel invalid '+stat+': '+result);
            F.stats[stat]=result;
        });
        F.maxhealth=Math.round((F.stats.max_stamina+F.stats.strength+10)/2+125);
        N.veraKestrel=F;
        return F;
    };

    /* Physical return to Redhaven: layer on top of the existing V10 real-map
       navigation tracker.  A POI/shop return does not qualify because the current
       passage is not the last recorded outdoor map.  House exit is handled in Red
       itself through vanilla $comesfromhouse2. */
    var raanaNeighborPreviousNavigationOverride = Config.navigation.override;
    Config.navigation.override = function (title) {
        var V = State.variables;
        var N = setup.raanaNeighborEnsureV1600();

        /* The scripted return ambush is guaranteed while pending, so it must be
           evaluated BEFORE the existing random travel-ambush override. */
        if (setup.raanaExpandedEnabledV1677('urban') && N.ambushPending === true &&
            title === "Red" &&
            typeof V.raanaTravelLastMapPassage === "string" &&
            V.raanaTravelLastMapPassage !== "Red" &&
            State.passage === V.raanaTravelLastMapPassage) {
            V.combat = 48;
            V.amb = true;
            return "RaanaTitanAmbushIntroV1680";
        }

        if (typeof raanaNeighborPreviousNavigationOverride === "function") {
            var previous = raanaNeighborPreviousNavigationOverride(title);
            if (previous) return previous;
        }
        return title;
    };
}());


/* RAANA MERCHANT DAUGHTER / TEENAGER SURVIVOR V16.08 */
(function () {
    "use strict";

    function num(v) {
        var n = Number(v);
        return Number.isFinite(n) ? n : 0;
    }
    function roll(a,b) {
        return Math.floor(Math.random() * (b-a+1)) + a;
    }
    function clamp(v,a,b) {
        return Math.max(a, Math.min(b, Number(v) || 0));
    }
    function pathName(p) {
        if (p === "vengeful") return "Vengeful";
        if (p === "merchant") return "Merchant";
        if (p === "submissive") return "Submissive";
        if (p === "newlife") return "New Life";
        if (p === "broken") return "Broken";
        return "";
    }

    setup.raanaTeenPathNameV1608 = pathName;

    /* Persistent rescue profile: Nina uses the user-selected vanilla Av110
       portrait (Petite / body 2) in newly generated profiles. Once generated,
       the persistent profile is not rerolled or silently changed in old saves. */
    setup.raanaMerchantDaughterProfileV1608 = function () {
        var V = State.variables;
        if (!V.raanaNeighbor || typeof V.raanaNeighbor !== "object") V.raanaNeighbor = {};
        var N = V.raanaNeighbor;
        if (N.merchantDaughter && Number(N.merchantDaughter.schema) === 1) return N.merchantDaughter;
        var girlid = 110; // Nina: user-selected vanilla avatar Av110
        var body = 2;    // Petite (matching vanilla Av110)
        var height = roll(152,160);
        var weight = roll(43,51);
        var F = {
            schema:1,
            girlid:girlid,
            body:body,
            height:height,
            weight:weight,
            age:14,
            willpower:0,
            kind:80,
            discipline:10,
            int:10,
            dex:20,
            str:10,
            beauty:roll(130,180),
            charisma:10,
            maxstamina:20,
            aca:10,
            admin:10,
            med:10,
            tech:10,
            occult:0,
            melee:10,
            ranged:10,
            domestic:0,
            acro:10,
            dancing:20,
            per:10,
            singing:roll(60,150),
            garden:0,
            survival:0,
            likesadist:10,
            lesbian:0,
            devotion:roll(0,80),
            warfame:0,
            prest:0,
            prostscore:0,
            taint:0,
            pussyxp:0,
            analxp:0,
            oralxp:0,
            deepxp:0,
            kissingxp:10,
            likepussy:0,
            likeanal:0,
            likeoral:0
        };
        F.toughness = Math.round((F.maxstamina + F.str + (body === 2 ? 10 : 0)) / 2);
        N.merchantDaughter = F;
        return F;
    };

    setup.raanaTeenSurvivorCheckV1608 = function (npc) {
        if (!npc || npc.raanaTeenSurvivor !== true || npc.raanaTeenResolved === true) return npc;
        if (num(npc.age) < 18) return npc;

        /* RAANA NINA AGE 18 ROLE PATH RESTRICTIONS V16.39 */
        var initialRole = npc.raanaNinaInitialRole || npc.raanaNinaRescueRole || "";
        if (["slave", "servant", "adopt"].indexOf(initialRole) < 0) return npc;
        var scores = {
            /* At least 110 Willpower; only adoption can grant Vengeful. */
            vengeful: initialRole === "adopt" ? Math.max(0, num(npc.willpower) - 60) : 0,
            /* At least 50 Intelligence. */
            merchant: Math.max(0, num(npc.int)),
            /* 10 Willpower or less. */
            submissive: Math.max(0, 60 - num(npc.willpower)),
            /* At least 50 Performance. */
            newlife: Math.max(0, num(npc.per))
        };
        var best = 49;
        var tied = [];
        ["vengeful","merchant","submissive","newlife"].forEach(function (key) {
            var score = scores[key];
            if (score < 50) return;
            if (score > best) {
                best = score;
                tied = [key];
            } else if (score === best) {
                tied.push(key);
            }
        });
        var path = tied.length ? tied[roll(0,tied.length-1)] : (initialRole === "slave" ? "broken" : "");
        npc.raanaTeenPath = path;
        npc.raanaTeenResolved = true;
        npc.raanaTeenResolvedAge = num(npc.age);
        npc.raanaTeenPathScores = scores;

        if (path === "vengeful") {
            npc.traitcrack = 100;
            npc.traitwarrior = 100;
            npc.traitber = 100;
            var specs = [1,2,3,4,6,7];
            npc.traitweapon = specs[roll(0,specs.length-1)];
            npc.maxstamina = Math.min(120, num(npc.maxstamina) + 10);
            npc.str = Math.min(120, num(npc.str) + 10);
            npc.dex = Math.min(120, num(npc.dex) + 10);
        } else if (path === "merchant") {
            npc.traitjester = 100;
            npc.traitwork = 100;
            npc.traitperf = 100;
            npc.discipline = Math.min(100, num(npc.discipline) + 20);
            npc.charisma = Math.min(100, num(npc.charisma) + 20);
        } else if (path === "submissive") {
            npc.traitsub = 100;
            npc.traitperv = 100;
            var fixation = roll(1,3);
            if (fixation === 1) npc.traitsize = 100;
            if (fixation === 2) npc.traitoralfix = 100;
            if (fixation === 3) npc.traitanal = 100;
        } else if (path === "newlife") {
            npc.traitstarlet = 100;
            npc.traitextro = 100;
            npc.traitgstar = 100;
            npc.dancing = num(npc.dancing) + 20;
            npc.per = num(npc.per) + 20;
            npc.singing = num(npc.singing) + 20;
            npc.acro = num(npc.acro) + 20;
            npc.warfame = num(npc.warfame) + 20;
        } else if (path === "broken") {
            npc.willpower = 0;
            npc.traitemo = 100;
            npc.traitsub = 100;
        }

        /* Physical stats can change at resolution, so keep current Health full
           only if it was already full immediately before this one-time evolution. */
        if (path === "vengeful") {
            var bod = num(npc.body) === 2 ? 10 : 0;
            npc.toughness = Math.round((num(npc.maxstamina) + num(npc.str) + bod) / 2);
            npc.health = Math.min(num(npc.health), npc.toughness);
        }
        return npc;
    };

    setup.raanaTeenGrowthModifierV1608 = function (npc, stat) {
        if (!npc || npc.raanaTeenSurvivor !== true || npc.raanaTeenResolved !== true) return 0;
        var p = npc.raanaTeenPath || "";
        if (p === "broken") return -50;
        if (p === "vengeful" && (stat === "melee" || stat === "ranged")) return 20;
        if (p === "merchant" && (stat === "admin" || stat === "int" || stat === "charisma")) return 20;
        if (p === "submissive") {
            if (stat === "willpower") return -20;
            if (["likesadist","oralxp","analxp","pussyxp","kissingxp"].indexOf(stat) >= 0) return 20;
        }
        if (p === "newlife" && ["dancing","per","singing","acro","warfame"].indexOf(stat) >= 0) return 20;
        return 0;
    };

    setup.raanaTeenGrowthCapV1608 = function (npc, stat, vanillaCap) {
        vanillaCap = Number(vanillaCap);
        if (!Number.isFinite(vanillaCap) || vanillaCap < 1) vanillaCap = 1000000;
        if (!npc || npc.raanaTeenSurvivor !== true || npc.raanaTeenResolved !== true) return vanillaCap;
        if (npc.raanaTeenPath === "vengeful" && (stat === "melee" || stat === "ranged")) return 150;
        if (npc.raanaTeenPath === "merchant" && (stat === "admin" || stat === "int" || stat === "charisma")) return 150;
        if (npc.raanaTeenPath === "newlife" && ["dancing","per","singing","acro","warfame"].indexOf(stat) >= 0) return 1000000;
        return vanillaCap;
    };

    /* Used only for existing vanilla growth rolls.  Positive modifiers add one
       independent bonus chance when the vanilla roll misses; negative modifiers
       can cancel a vanilla success.  Non-roll stat changes are untouched. */
    setup.raanaTeenGrowthAttemptV1608 = function (npc, stat, vanillaSuccess, eligible, current, vanillaCap) {
        if (!npc || npc.raanaTeenSurvivor !== true || npc.raanaTeenResolved !== true) return !!vanillaSuccess;
        var cap = setup.raanaTeenGrowthCapV1608(npc, stat, vanillaCap);
        if (num(current) >= cap) return false;
        var mod = setup.raanaTeenGrowthModifierV1608(npc, stat);
        if (mod === 0) return !!vanillaSuccess;
        if (mod < 0) return !!vanillaSuccess && roll(1,100) > Math.abs(mod);
        if (vanillaSuccess) return true;
        return !!eligible && roll(1,100) <= mod;
    };

    setup.raanaTeenClassroomChanceV1608 = function (npc, stat, current, chance) {
        chance = Math.max(0, Number(chance) || 0);
        if (!npc || npc.raanaTeenSurvivor !== true || npc.raanaTeenResolved !== true) return chance;
        var cap = setup.raanaTeenGrowthCapV1608(npc, stat, 1000000);
        if (num(current) >= cap) return 0;
        return clamp(chance + setup.raanaTeenGrowthModifierV1608(npc, stat), 0, 100);
    };

    setup.raanaTeenForemanSkillV1608 = function (npc) {
        var value = num(npc && npc.int);
        if (npc && npc.raanaTeenSurvivor === true && npc.raanaTeenPath === "merchant") value += 20;
        return value;
    };

    setup.raanaTeenMerchantBarkeeperBonusV1608 = function (npc) {
        return npc && npc.raanaTeenSurvivor === true && npc.raanaTeenPath === "merchant" ? 35 : 0;
    };

    setup.raanaTeenSubmissiveIncomeMultiplierV1608 = function (npc) {
        return npc && npc.raanaTeenSurvivor === true && npc.raanaTeenPath === "submissive" ? 2 : 1;
    };

    setup.raanaTeenNewLifePerformanceBonusV1608 = function (npc) {
        return npc && npc.raanaTeenSurvivor === true && npc.raanaTeenPath === "newlife" ? 20 : 0;
    };
}());

/* RAANA FIRST TITAN KIDNAPPED HOUSEHOLD RESCUE V16.35 */
(function () {
    "use strict";
    setup.raanaNeighborRescueKidnappedV1635 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        if (N.bossRescueProcessed === true) return Array.isArray(N.bossRescuedNames) ? N.bossRescuedNames : [];
        if (N.houseUnlocked !== true || Number(N.boss) !== 0) return [];
        var V = State.variables;
        var rescued = [], rescuedIds = [];
        if (V.npc && typeof V.npc === "object") {
            Object.keys(V.npc).forEach(function (key) {
                var npc = V.npc[key];
                if (!npc || npc.raanaTitanKidnapped !== true || Number(npc.state) !== -1) return;
                /* The captive's original Household slot was never cleared.
                   Restore availability, but NOT the job that MasterChange removed. */
                var previous = Number(npc.raanaTitanKidnappedPrevState);
                npc.state = Number.isFinite(previous) && previous >= 1 ? previous : 1;
                npc.dayblock = 0;
                npc.busy = 0;
                npc.program = 0;
                npc.teacher = 0;
                npc.raanaTitanKidnapped = false;
                npc.raanaTitanKidnapNeedsFinalize = false;
                npc.raanaTitanRescued = true;
                rescued.push(String(npc.girlname || "Unnamed captive") + (npc.last ? " " + String(npc.last) : ""));
                rescuedIds.push(Number(npc.actnpc));
            });
        }
        if (Array.isArray(N.kidnappedActnpcs)) {
            N.kidnappedActnpcs = N.kidnappedActnpcs.filter(function (id) {
                return rescuedIds.indexOf(Number(id)) < 0;
            });
        }
        N.bossRescuedNames = rescued;
        N.bossRescueProcessed = true;
        return rescued;
    };
}());

/* RAANA NINA REDHAVEN RESCUE CHOICES V16.37 */
(function () {
    "use strict";
    function state() { return State.variables; }
    function quest() { return setup.raanaNeighborEnsureV1600(); }
    function unlocked() {
        var N = quest();
        return N.houseUnlocked === true && Number(N.boss) === 0 && !N.ninaChoice;
    }
    function findNina() {
        var V = state();
        if (!V.npc || typeof V.npc !== "object") return null;
        var keys = Object.keys(V.npc);
        for (var i = 0; i < keys.length; i++) {
            if (V.npc[keys[i]] && V.npc[keys[i]].raanaMerchantDaughter === true) return V.npc[keys[i]];
        }
        return null;
    }
    /* RAANA NINA VISIBLE HOUSEHOLD SLOTS V16.44 */
    setup.raanaNinaVisibleSlotLimitV1644 = function () {
        var V = state(), pages = 8;
        /* Match vanilla SMenu2: base pages 1..8, dormitory 9..12,
           second annex 13..16. Never use Manhunters page 17. */
        var dormLevel = V.mch && V.mch.dorms ? Number(V.mch.dorms.level) || 0 : 0;
        if (V.bigdorms === true || dormLevel >= 2) pages = Math.max(pages, 10);
        if (V.exhouse === true || dormLevel >= 3) pages = Math.max(pages, 12);
        if (V.ownannex2 === true) pages = 16;
        return pages * 8;
    };
    setup.raanaNinaHasHouseholdSlotV1637 = function () {
        var slots = state().slot;
        if (!slots || typeof slots !== "object") return false;
        var limit = setup.raanaNinaVisibleSlotLimitV1644();
        /* Only real, initialized and empty vanilla Household slots count. */
        for (var i = 1; i <= limit; i++) {
            if (Object.prototype.hasOwnProperty.call(slots,i) && Number(slots[i]) === 0) return true;
        }
        /* RAANA GARRISON NINA SLOT ELIGIBILITY V16.45 */
        setup.raanaGarrisonEnsureSlotsV1645();
        var extraMax = setup.raanaGarrisonDormMaxSlotV1645();
        for (var extra = 137; extra <= extraMax; extra++) {
            if (Object.prototype.hasOwnProperty.call(slots,extra) && Number(slots[extra]) === 0) return true;
        }
        return false;
    };
    setup.raanaNinaCanChooseV1637 = function (role) {
        if (!unlocked()) return false;
        if (role === "skyguard") return true;
        if (["slave","servant","adopt"].indexOf(role) < 0) return false;
        return setup.raanaNinaHasHouseholdSlotV1637() && !findNina();
    };
    setup.raanaNinaCommitHouseholdV1637 = function (role) {
        if (!["slave","servant","adopt"].includes(role)) return false;
        var N = quest();
        if (!unlocked()) return false;
        var npc = findNina();
        if (!npc || Number(npc.state) < 1) return false;
        var V = state();
        npc.girlname = "Nina";
        npc.last = role === "servant" ? "Vestergaard" : (role === "adopt" ? String(V.pcLastName || "") : "");
        npc.girlnames = "Nina's";
        npc.mydaughter = role === "adopt";
        npc.raanaNinaInitialRole = role;
        npc.raanaNinaRescueRole = role;
        npc.status = role === "slave" ? 1 : 2;
        npc.ostatus = npc.status;
        N.ninaChoice = role;
        N.ninaNpcId = Number(npc.actnpc);
        return true;
    };
    setup.raanaNinaSendToSkyguardV1637 = function () {
        if (!setup.raanaNinaCanChooseV1637("skyguard")) return false;
        var N = quest(), V = state();
        if (!V.faction || !V.faction.ikaanos) return false;
        V.faction.ikaanos.standing = (Number(V.faction.ikaanos.standing) || 0) + 5;
        N.ninaChoice = "skyguard";
        N.ninaSentDay = Number(V.days) || 0;
        N.ninaSkyguardVisitDone = false;
        return true;
    };
}());

/* RAANA NINA ROLE ROLL MODIFIERS V16.38 */
(function () {
    "use strict";
    setup.raanaNinaRoleBonusV1638 = function (npc, key) {
        if (!npc || npc.raanaMerchantDaughter !== true) return 0;
        var role = npc.raanaNinaInitialRole || npc.raanaNinaRescueRole || "";
        if (role === "adopt" && ["affection", "happiness", "willpower"].indexOf(key) >= 0) return 5;
        if (role === "servant" && ["happiness", "domestic", "admin"].indexOf(key) >= 0) return 5;
        return 0;
    };
}());

/* RAANA NINA SKYGUARD RETURN V16.40 */
(function () {
    "use strict";
    setup.raanaNinaSkyguardDueV1640 = function () {
        var V = State.variables;
        var N = setup.raanaNeighborEnsureV1600();
        if (!N || N.ninaChoice !== "skyguard" || N.ninaSkyguardVisitDone === true) return false;
        var sent = Number(N.ninaSentDay), today = Number(V.days);
        return Number.isFinite(sent) && Number.isFinite(today) && today - sent >= 365;
    };
    setup.raanaNinaSkyguardCompleteV1640 = function () {
        var V = State.variables;
        if (V.raanaNinaSkyguardExitPending !== true || !setup.raanaNinaSkyguardDueV1640()) return false;
        var N = setup.raanaNeighborEnsureV1600();
        N.ninaSkyguardVisitDone = true;
        V.raanaNinaSkyguardExitPending = false;
        return true;
    };
}());

/* RAANA NINA NONSEXUAL ROLE ROLLS V16.41 */
(function () {
    "use strict";
    setup.raanaNinaMoodBonusV1641 = function (npc) {
        return setup.raanaNinaRoleBonusV1638(npc, "happiness");
    };
    setup.raanaNinaRollLTEV1641 = function (npc, category, roll, threshold) {
        var bonus = setup.raanaNinaRoleBonusV1638(npc, category);
        return Number(roll) <= Number(threshold) + bonus;
    };
}());

/* RAANA NINA MC SLAVE ROLE ROLLS V16.42 */
(function () {
    "use strict";
    setup.raanaNinaMCSlaveRollBonusV1642 = function (npc, category) {
        if (!npc || npc.raanaMerchantDaughter !== true || !(Number(npc.age) >= 18)) return 0;
        var role = npc.raanaNinaInitialRole || npc.raanaNinaRescueRole || "";
        if (role !== "slave") return 0;
        return ["submission", "bondage", "dominance"].indexOf(category) >= 0 ? 5 : 0;
    };
}());

/* RAANA REDHAVEN GARRISON RENOVATION V16.43 */
(function () {
    "use strict";
    var COST = 250000;
    setup.raanaGarrisonAvailableV1643 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        return !!N && N.houseUnlocked === true && Number(N.boss) === 0;
    };
    setup.raanaGarrisonRenovatedV1643 = function () {
        if (!setup.raanaExpandedEnabledV1677('garrison')) return false;
        var N = setup.raanaNeighborEnsureV1600();
        return N && N.garrisonRenovated === true;
    };
    setup.raanaGarrisonCanRenovateV1643 = function () {
        if (!setup.raanaGarrisonAvailableV1643() || setup.raanaGarrisonRenovatedV1643()) return false;
        var funds = Number(State.variables.cash);
        return Number.isFinite(funds) && funds >= COST;
    };
    setup.raanaGarrisonRenovateV1643 = function () {
        /* The same conditions are checked at click-time, not just at render-time. */
        if (!setup.raanaGarrisonCanRenovateV1643()) return false;
        var V = State.variables, N = setup.raanaNeighborEnsureV1600();
        V.cash = Number(V.cash) - COST;
        N.garrisonRenovated = true;
        N.garrisonRenovationDay = Number(V.days) || 0;
        return true;
    };
}());

/* RAANA GARRISON DORMITORIES V16.45 */
(function () {
    "use strict";
    var COSTS = [0,100000,250000,500000];
    var FIRST = 137, LAST = 160;
    function N() { return setup.raanaNeighborEnsureV1600(); }
    function V() { return State.variables; }
    setup.raanaGarrisonDormLevelV1645 = function () {
        var n = N(), value = Number(n && n.garrisonDormLevel);
        return n && n.garrisonRenovated === true && Number.isInteger(value)
            ? Math.max(0, Math.min(3, value)) : 0;
    };
    setup.raanaGarrisonDormMaxSlotV1645 = function () {
        return FIRST-1 + 8 * setup.raanaGarrisonDormLevelV1645();
    };
    setup.raanaGarrisonEnsureSlotsV1645 = function () {
        var v = V(), level = setup.raanaGarrisonDormLevelV1645();
        if (level === 0) return false;
        if (!Array.isArray(v.slot)) return false;
        var max = FIRST-1 + level*8;
        for (var i = FIRST; i <= max; i++) {
            if (!Object.prototype.hasOwnProperty.call(v.slot, i)) v.slot[i] = 0;
        }
        if (v.npcpage && typeof v.npcpage === "object") {
            if (!v.npcpage.name18) v.npcpage.name18 = "Garrison I";
            if (!v.npcpage.name19) v.npcpage.name19 = "Garrison II";
            if (!v.npcpage.name20) v.npcpage.name20 = "Garrison III";
        }
        return true;
    };
    setup.raanaGarrisonCanBuyDormV1645 = function (tier) {
        if (!Number.isInteger(tier) || tier < 1 || tier > 3) return false;
        if (!setup.raanaGarrisonRenovatedV1643()) return false;
        if (setup.raanaGarrisonDormLevelV1645() !== tier-1) return false;
        var cash = Number(V().cash);
        return Number.isFinite(cash) && cash >= COSTS[tier];
    };
    setup.raanaGarrisonBuyDormV1645 = function (tier) {
        if (!setup.raanaGarrisonCanBuyDormV1645(tier)) return false;
        var v = V(), n = N();
        if (!Array.isArray(v.slot)) return false;
        /* Fail without charging if any future reserved Garrison slot is occupied. */
        for (var i=FIRST+8*(tier-1); i<FIRST+8*tier; i++) {
            if (Object.prototype.hasOwnProperty.call(v.slot,i) && Number(v.slot[i]) !== 0) return false;
        }
        v.cash = Number(v.cash) - COSTS[tier];
        n.garrisonDormLevel = tier;
        setup.raanaGarrisonEnsureSlotsV1645();
        return true;
    };
    setup.raanaGarrisonDormSlotOpenV1645 = function (slot) {
        var index = Number(slot);
        return Number.isInteger(index) && index >= FIRST && index <= LAST &&
            index <= setup.raanaGarrisonDormMaxSlotV1645();
    };
    setup.raanaGarrisonVanillaSlotOpenV1645 = function (slot) {
        var i=Number(slot), v=V();
        if (!Number.isInteger(i) || i<1 || i>128) return false;
        /* Keep the old vanilla placement behavior until one Garrison dorm exists. */
        if (setup.raanaGarrisonDormLevelV1645() === 0) return true;
        if (i <= 64) return true;
        if (i <= 80) return v.bigdorms === true;
        if (i <= 96) return v.exhouse === true;
        return v.ownannex2 === true;
    };
    setup.raanaGarrisonMoveToV1645 = function (actnpc, source, destination) {
        setup.raanaGarrisonEnsureSlotsV1645();
        var v=V(), s=Number(source), d=Number(destination), id=Number(actnpc)+1;
        if (!Array.isArray(v.slot) || !Number.isInteger(s) || !Number.isInteger(d) ||
            !Number.isInteger(id) || id<1 || s===d) return false;
        if (!setup.raanaGarrisonDormSlotOpenV1645(d)) return false;
        if (Number(v.slot[s]) !== id || Number(v.slot[d]) !== 0) return false;
        /* Never relocate into the reserved Manhunter page. */
        if (s>=129 && s<=136) return false;
        v.slot[d] = id;
        v.slot[s] = 0;
        v.activeslot = d;
        if (v.npcpage) v.npcpage.number = 18+Math.floor((d-FIRST)/8);
        return true;
    };
    setup.raanaGarrisonClearSlotV1645 = function (npcId) {
        var v=V(), id=Number(npcId);
        if (!Array.isArray(v.slot) || !Number.isInteger(id) || id<1) return 0;
        var cleared=0;
        for (var i=FIRST; i<=LAST; i++) {
            if (Object.prototype.hasOwnProperty.call(v.slot,i) && Number(v.slot[i]) === id) {
                v.slot[i]=0; cleared++;
            }
        }
        return cleared;
    };
}());

/* RAANA GARRISON TRAINING YARD SETUP V16.46 */
(function () {
    "use strict";
    var COST = 500000;
    var PROGRAMS = {physical: ["Strength", "Stamina"], combat: ["Melee", "Ranged"], dexterity: ["Dexterity", "Acrobatics"]};
    function V() { return State.variables; }
    function N() { return setup.raanaNeighborEnsureV1600(); }
    function groupOK(g) { return g === 1 || g === 2; }
    /* RAANA GARRISON NPC OBJECT ROSTER V16.47 */
    function active(npc, index) {
        var v=V();
        if (!npc || typeof npc !== "object" || !(Number(npc.state)>=1) ||
            !Number.isInteger(index) || index<0 ||
            Number(npc.actnpc)!==index || !Array.isArray(v.slot)) return false;
        var id=index+1;
        for (var k=1;k<=160;k++) if (Number(v.slot[k])===id) return true;
        return false;
    }
    function roster() {
        var root=V().npc, result=[];
        if (!root || typeof root!=="object") return result;
        Object.keys(root).forEach(function (key) {
            var match=/^av([1-9][0-9]*)$/.exec(key);
            if (!match) return;
            var index=Number(match[1])-1, npc=root[key];
            if (active(npc,index)) result.push({i:index,npc:npc});
        });
        return result.sort(function(a,b){return a.i-b.i;});
    }
    function roleField(role) {
        if (role === "teacher") return "raanaGarrisonYardTeacherV1646";
        if (role === "student") return "raanaGarrisonYardStudentV1646";
        return null;
    }
    function members(role,group) {
        if (!groupOK(group) || !roleField(role)) return [];
        var field = roleField(role);
        return roster().filter(function(entry){return Number(entry.npc[field]) === group;});
    }
    function displayName(entry) {
        var n=entry.npc, first=String(n.girlname || "NPC"), last=String(n.last || "");
        return (first + (last ? " " + last : "") + " (#" + (entry.i+1) + ")").trim();
    }
    setup.raanaGarrisonYardBuiltV1646 = function () {
        var n=N(); return setup.raanaGarrisonRenovatedV1643() && n && n.garrisonYardBuilt === true;
    };
    setup.raanaGarrisonYardCanBuyV1646 = function () {
        var n=N(), cash=Number(V().cash);
        return setup.raanaGarrisonRenovatedV1643() && n.garrisonYardBuilt !== true &&
            Number.isFinite(cash) && cash >= COST;
    };
    setup.raanaGarrisonYardBuyV1646 = function () {
        if (!setup.raanaGarrisonYardCanBuyV1646()) return false;
        var n=N(),v=V();
        v.cash=Number(v.cash)-COST;
        n.garrisonYardBuilt=true;
        /* Programs are intentionally unselected until the player chooses. */
        if (typeof n.garrisonYardProgram1 !== "string") n.garrisonYardProgram1="";
        if (typeof n.garrisonYardProgram2 !== "string") n.garrisonYardProgram2="";
        return true;
    };
    setup.raanaGarrisonYardProgramV1646 = function (group) {
        if (!groupOK(group) || !setup.raanaGarrisonYardBuiltV1646()) return "";
        var value=N()["garrisonYardProgram" + group];
        return Object.prototype.hasOwnProperty.call(PROGRAMS,value) ? value : "";
    };
    setup.raanaGarrisonYardSetProgramV1646 = function (group,program) {
        if (!groupOK(group) || !setup.raanaGarrisonYardBuiltV1646() ||
            !Object.prototype.hasOwnProperty.call(PROGRAMS,program)) return false;
        N()["garrisonYardProgram"+group]=program; return true;
    };
    setup.raanaGarrisonYardProgramDescriptionV1646 = function (group) {
        var key=setup.raanaGarrisonYardProgramV1646(group);
        return key ? key.charAt(0).toUpperCase()+key.slice(1)+" ("+PROGRAMS[key].join(" / ")+")" : "Not selected";
    };
    setup.raanaGarrisonYardMembersV1646 = function (role,group) {
        return members(role,group).map(function(entry){return {i:entry.i,name:displayName(entry)};});
    };
    setup.raanaGarrisonYardCountV1646 = function (role,group) {return members(role,group).length;};
    setup.raanaGarrisonYardCandidatesV1646 = function (role,group) {
        if (!setup.raanaGarrisonYardBuiltV1646() || !groupOK(group) || !roleField(role)) return [];
        if (role === "teacher" && members(role,group).length >= 1) return [];
        if (role === "student" && members(role,group).length >= 10) return [];
        return roster().filter(function(entry) {
            var npc=entry.npc;
            /* Age/shift eligibility remains undecided; this screen stores roles only. */
            return !Number(npc.raanaGarrisonYardTeacherV1646) &&
                   !Number(npc.raanaGarrisonYardStudentV1646);
        }).map(function(entry){return {i:entry.i,name:displayName(entry)};});
    };
    setup.raanaGarrisonYardAssignV1646 = function (role,group,index) {
        if (!Number.isInteger(index) || !setup.raanaGarrisonYardBuiltV1646() ||
            !groupOK(group) || !roleField(role)) return false;
        var candidates=setup.raanaGarrisonYardCandidatesV1646(role,group);
        if (!candidates.some(function(entry){return entry.i===index;})) return false;
        V().npc["av"+(index+1)][roleField(role)]=group;
        return true;
    };
    setup.raanaGarrisonYardUnassignV1646 = function (role,group,index) {
        if (!Number.isInteger(index) || !groupOK(group) || !roleField(role) ||
            !setup.raanaGarrisonYardBuiltV1646()) return false;
        var v=V(),npc=v.npc && v.npc["av"+(index+1)];
        if (!active(npc,index) || Number(npc[roleField(role)]) !== group) return false;
        delete npc[roleField(role)]; return true;
    };
    setup.raanaGarrisonYardReleaseV1646 = function (id) {
        /* ClearSlot uses one-based _clearslot; a reused NPC slot must not inherit a role. */
        var index=Number(id)-1, arr=V().npc;
        var npc=Number.isInteger(index) && index>=0 && arr && arr["av"+id];
        if (!npc) return false;
        delete npc.raanaGarrisonYardTeacherV1646;
        delete npc.raanaGarrisonYardStudentV1646;
        return true;
    };
}());

/* RAANA GARRISON TRAINING DAILY V16.47 */
(function () {
    "use strict";
    var PROGRAMS = {
        physical: [{key:"str", label:"Strength"},{key:"maxstamina", label:"Stamina"}],
        combat: [{key:"melee", label:"Melee"},{key:"ranged", label:"Ranged"}],
        dexterity: [{key:"dex", label:"Dexterity"},{key:"acro", label:"Acrobatics"}]
    };
    function V() { return State.variables; }
    function N() { return setup.raanaNeighborEnsureV1600(); }
    function findNpc(index) {
        var all=V().npc;
        if (!Number.isInteger(index) || index < 0 || !all || typeof all !== "object") return null;
        return all["av" + (index+1)] || null;
    }
    function practicalCap(npc, skill) {
        if (skill === "str") {
            /* Body 1 Very petite, 2 Petite, 3-6 regular/curvy/plump,
               7 Muscular (the bulk build), 8 Herculean, 9 Titan.
               Body 10 Inhuman and unknown body codes have no agreed STR tier. */
            var body=Number(npc && npc.body);
            if (body === 1 || body === 2) return 115;
            if (body >= 3 && body <= 6) return 130;
            if (body === 7) return 140;
            if (body === 8) return 150;
            if (body === 9 || body === 10) return 200;
            return null;
        }
        if (skill === "melee" || skill === "ranged") return 150;
        if (skill === "maxstamina" || skill === "dex" || skill === "acro") return 130;
        return null;
    }
    function chanceFor(student, teacher, skill, core) {
        var cap=practicalCap(student,skill);
        if (cap === null) return 0;
        var sv=Number(student[skill]), tv=Number(teacher[skill]);
        if (!Number.isFinite(sv) || !Number.isFinite(tv) || sv >= tv) return 0;
        /* Exact Classroom base curve, level-1 room, normal mode, without
           Classroom-only library/MC assistance or teaching-mode bonuses. */
        if (typeof setup.raanaClassroomLearningChance !== "function") return 0;
        var roll=setup.raanaClassroomLearningChance(sv,tv,core,1,false,2,0);
        var chance=Math.max(0,Number(roll && roll.chance) || 0);
        if (sv >= cap) {
            var excess=sv-cap;
            var ceiling=excess <= 9 ? 1 : (excess <= 24 ? 0.5 : 0.25);
            chance=Math.min(chance,ceiling);
        }
        return Math.min(100,chance);
    }
    setup.raanaGarrisonYardPracticalCapV1647=practicalCap;
    setup.raanaGarrisonYardChanceV1647=chanceFor;
    setup.raanaGarrisonYardTrainingTickV1647=function () {
        if (!setup.raanaGarrisonYardBuiltV1646()) return null;
        var state=V(), day=Number(state.days);
        if (!Number.isFinite(day)) return null;
        var n=N();
        if (n.garrisonYardLastTrainingDayV1647 === day) return n.garrisonYardLastTrainingReportV1647 || null;
        /* Lock before performing any roll: an extra call in the same day cannot
           train twice, including if the call is repeated from passage navigation. */
        n.garrisonYardLastTrainingDayV1647=day;
        var report={day:day, attempts:0, gains:0, groups:[]};
        n.garrisonYardLastTrainingReportV1647=report;
        for (var group=1; group<=2; group++) {
            var id=setup.raanaGarrisonYardProgramV1646(group);
            var skills=PROGRAMS[id], teachers=setup.raanaGarrisonYardMembersV1646("teacher",group);
            var students=setup.raanaGarrisonYardMembersV1646("student",group);
            var row={group:group, program:id, trained:0, gains:0, status:"ok"};
            report.groups.push(row);
            if (!skills) {row.status="no-program"; continue;}
            if (teachers.length !== 1) {row.status="no-teacher"; continue;}
            if (students.length===0) {row.status="no-students"; continue;}
            if (typeof setup.raanaClassroomLearningChance !== "function" ||
                typeof setup.raanaClassroomRoll !== "function") {row.status="classroom-unavailable"; continue;}
            var teacher=findNpc(teachers[0].i);
            if (!teacher || !(Number(teacher.state)>=1)) {row.status="no-teacher"; continue;}
            /* Same as Classroom: the program's first subject is teacher quality,
               while the actual teacher value of each subject limits that subject. */
            var core=Number(teacher[skills[0].key]) || 0;
            students.slice(0,10).forEach(function (entry) {
                var student=findNpc(entry.i);
                if (!student || !(Number(student.state)>=1) || entry.i===teachers[0].i) return;
                row.trained++;
                skills.forEach(function (subject) {
                    var current=Number(student[subject.key]);
                    if (!Number.isFinite(current) ||
                        (subject.key==="str" && practicalCap(student,"str")===null)) return;
                    var chance=chanceFor(student,teacher,subject.key,core);
                    if (chance<=0) return;
                    report.attempts++;
                    if (setup.raanaClassroomRoll(chance)) {
                        student[subject.key]=current+1;
                        row.gains++;
                        report.gains++;
                    }
                });
            });
        }
        return report;
    };
}());

/* RAANA GARRISON INFIRMARY OPT-IN MEDICINE V16.48 */
(function () {
    "use strict";
    var COST=500000, WARES={tendstim:"ownstimb",ointment:"ownointment"};
    function V(){return State.variables;}
    function N(){return setup.raanaNeighborEnsureV1600();}
    function num(value){var n=Number(value);return Number.isFinite(n)?n:0;}
    function stock(n,item){return Math.max(0,Math.floor(num(n["garrisonInfirmaryStock_"+item])));}
    function clinic(){return N();}
    function built(){var n=clinic();return setup.raanaGarrisonRenovatedV1643()&&n&&n.garrisonInfirmaryBuilt===true;}
    function staff(){
        if(!built())return [];
        var v=V(),result=[],npcRoot=v.npc,slots=v.slot;
        if(!npcRoot||typeof npcRoot!=="object"||!Array.isArray(slots))return [];
        Object.keys(npcRoot).forEach(function(key){
            var match=/^av([1-9][0-9]*)$/.exec(key);
            if(!match)return;
            var id=Number(match[1]),npc=npcRoot[key];
            if(!npc||typeof npc!=="object"||npc.raanaGarrisonInfirmaryMedicV1648!==true||
               !(num(npc.state)>=1)||num(npc.actnpc)!==id-1)return;
            for(var k=1;k<=160;k++){
                if(k>=129&&k<=136)continue; /* Manhunter page never counts as Household */
                if(num(slots[k])===id){result.push({id:id,npc:npc});return;}
            }
        });
        return result.sort(function(a,b){return a.id-b.id;}).slice(0,2);
    }
    function candidates(){
        if(!built())return [];
        var v=V(),root=v.npc,slots=v.slot,result=[];
        if(!root||typeof root!=="object"||!Array.isArray(slots))return [];
        Object.keys(root).forEach(function(key){
            var m=/^av([1-9][0-9]*)$/.exec(key);if(!m)return;
            var id=Number(m[1]),npc=root[key];
            if(!npc||!(num(npc.state)>=1)||num(npc.actnpc)!==id-1||npc.raanaGarrisonInfirmaryMedicV1648===true)return;
            for(var k=1;k<=160;k++){
                if(k>=129&&k<=136)continue;
                if(num(slots[k])===id){result.push({id:id,npc:npc});return;}
            }
        });
        return result.sort(function(a,b){return a.id-b.id;});
    }
    function label(entry){return String(entry.npc.girlname||"NPC")+" (#"+entry.id+")";}
    function factor(npc){return Math.max(0,Math.min(100,num(npc.med)))/50;}
    /* RAANA GARRISON INFIRMARY FIXED 8 PATIENTS V16.49 */
    function capacity(npc){return 8;}
    function healAmount(npc){return Math.round(30*factor(npc));}
    /* RAANA GARRISON INFIRMARY DAILY WEAR V16.50 */
    function wearAmount(npc){return Math.round(5*factor(npc));}
    function income(npc){return Math.round(80*factor(npc));}
    function mode(npc){return npc.raanaGarrisonInfirmaryModeV1648==="external"?"external":"own";}
    function canWear(npc){
        var sex=num(npc.sex);
        return ["oralwear"].concat(sex===0?["analwear","nipplewear","pussywear"]:[]);
    }
    function hasWear(npc){return canWear(npc).some(function(key){return num(npc[key])>0;});}
    function name(item){return item==="tendstim"?"Tendstim":"Healing Ointment";}
    setup.raanaGarrisonInfirmaryBuiltV1648=built;
    setup.raanaGarrisonInfirmaryCanBuyV1648=function(){return setup.raanaGarrisonRenovatedV1643() && !built() && num(V().cash)>=COST;};
    setup.raanaGarrisonInfirmaryBuyV1648=function(){
        if(!setup.raanaGarrisonInfirmaryCanBuyV1648())return false;
        V().cash=num(V().cash)-COST;
        var n=clinic();n.garrisonInfirmaryBuilt=true;
        n.garrisonInfirmaryUse_tendstim=false;
        n.garrisonInfirmaryUse_ointment=false;
        n.garrisonInfirmaryStock_tendstim=0;
        n.garrisonInfirmaryStock_ointment=0;
        return true;
    };
    setup.raanaGarrisonInfirmaryStaffV1648=function(){
        return staff().map(function(e){return {id:e.id,name:label(e),mode:mode(e.npc),med:num(e.npc.med),
            patients:capacity(e.npc),heal:healAmount(e.npc),wear:wearAmount(e.npc),income:income(e.npc)};});
    };
    setup.raanaGarrisonInfirmaryCandidatesV1648=function(){return candidates().map(function(e){return {id:e.id,name:label(e),med:num(e.npc.med)};});};
    setup.raanaGarrisonInfirmaryAssignV1648=function(id){
        id=Number(id);if(!Number.isInteger(id)||staff().length>=2||!built())return false;
        var e=candidates().find(function(x){return x.id===id;});if(!e)return false;
        e.npc.raanaGarrisonInfirmaryMedicV1648=true;
        e.npc.raanaGarrisonInfirmaryModeV1648="own";
        return true;
    };
    setup.raanaGarrisonInfirmaryUnassignV1648=function(id){
        id=Number(id);var e=staff().find(function(x){return x.id===id;});if(!e)return false;
        delete e.npc.raanaGarrisonInfirmaryMedicV1648;
        delete e.npc.raanaGarrisonInfirmaryModeV1648;
        return true;
    };
    setup.raanaGarrisonInfirmarySetModeV1648=function(id,choice){
        if(choice!=="own"&&choice!=="external")return false;
        id=Number(id);var e=staff().find(function(x){return x.id===id;});if(!e)return false;
        e.npc.raanaGarrisonInfirmaryModeV1648=choice;return true;
    };
    setup.raanaGarrisonInfirmaryReleaseV1648=function(id){
        id=Number(id);var root=V().npc,npc=root&&root["av"+id];
        if(!Number.isInteger(id)||id<1||!npc)return false;
        delete npc.raanaGarrisonInfirmaryMedicV1648;
        delete npc.raanaGarrisonInfirmaryModeV1648;return true;
    };
    setup.raanaGarrisonInfirmaryUseV1648=function(item){return built() &&
        Object.prototype.hasOwnProperty.call(WARES,item) && clinic()["garrisonInfirmaryUse_"+item]===true;};
    setup.raanaGarrisonInfirmaryToggleV1648=function(item){
        if(!built()||!Object.prototype.hasOwnProperty.call(WARES,item))return false;
        var n=clinic(),key="garrisonInfirmaryUse_"+item;
        n[key]=n[key]!==true;return n[key];
    };
    setup.raanaGarrisonInfirmaryStockV1648=function(item){return built()&&Object.prototype.hasOwnProperty.call(WARES,item)?stock(clinic(),item):0;};
    setup.raanaGarrisonInfirmaryInventoryV1648=function(item){return Object.prototype.hasOwnProperty.call(WARES,item)?Math.max(0,Math.floor(num(V()[WARES[item]]))):0;};
    setup.raanaGarrisonInfirmaryTransferV1648=function(item,amount,direction){
        if(!built()||!Object.prototype.hasOwnProperty.call(WARES,item)||
           (direction!=="deposit"&&direction!=="withdraw"))return false;
        var v=V(),n=clinic(),invent=WARES[item],key="garrisonInfirmaryStock_"+item;
        var available=direction==="deposit"?Math.max(0,Math.floor(num(v[invent]))):stock(n,item);
        var quantity=amount==="all"?available:Number(amount);
        if(!Number.isInteger(quantity)||quantity<1||quantity>available)return false;
        if(direction==="deposit"){v[invent]=available-quantity;n[key]=stock(n,item)+quantity;}
        else{n[key]=stock(n,item)-quantity;v[invent]=Math.max(0,Math.floor(num(v[invent])))+quantity;}
        return true;
    };
    setup.raanaGarrisonInfirmaryIncomeV1648=function(){
        return staff().reduce(function(total,e){return total+(mode(e.npc)==="external"?income(e.npc):0);},0);
    };
    setup.raanaGarrisonInfirmaryDailyV1648=function(){
        if(!built())return null;
        var n=clinic(),v=V(),day=Number(v.days);
        if(!Number.isFinite(day))return null;
        if(n.garrisonInfirmaryLastDayV1648===day)return n.garrisonInfirmaryLastReportV1648||null;
        n.garrisonInfirmaryLastDayV1648=day;
        var report={day:day,doctors:0,patients:0,health:0,wear:0,tendstims:0,ointments:0,externalIncome:0};
        n.garrisonInfirmaryLastReportV1648=report;
        var doctors=staff(),ointmentApplied={};
        doctors.forEach(function(d){
            if(mode(d.npc)==="external"){report.externalIncome+=income(d.npc);return;}
            report.doctors++;
            var cap=capacity(d.npc),heal=healAmount(d.npc),wear=wearAmount(d.npc);
            if(cap<1)return;
            var patients=candidates().concat(doctors).filter(function(e){
                /* valid Household entries only; never treat stale/deleted NPCs */
                return e.npc!==d.npc && (num(e.npc.health)<num(e.npc.toughness) ||
                    (wear>0 && hasWear(e.npc)) ||
                    (n.garrisonInfirmaryUse_ointment===true && stock(n,"ointment")>=1 && hasWear(e.npc)));
            });
            /* Doctors themselves may be patients of another medic. */
            patients.sort(function(a,b){return num(a.npc.health)-num(b.npc.health)||a.id-b.id;});
            patients.slice(0,cap).forEach(function(e){
                var p=e.npc,maximum=Math.max(0,num(p.toughness));
                var before=Math.max(0,num(p.health));
                if(before<maximum&&heal>0){p.health=Math.min(maximum,before+heal);report.health+=p.health-before;}
                report.patients++;
                /* Natural treatment applies to EACH applicable Physical Wear category. */
                if(wear>0){
                    canWear(p).forEach(function(key){
                        var oldWear=Math.max(0,num(p[key]));
                        if(oldWear<=0)return;
                        p[key]=Math.max(0,oldWear-wear);
                        report.wear+=oldWear-p[key];
                    });
                }
                if(n.garrisonInfirmaryUse_tendstim===true){
                    while(num(p.health)<maximum && stock(n,"tendstim")>=1){
                        n.garrisonInfirmaryStock_tendstim=stock(n,"tendstim")-1;
                        p.health=Math.min(maximum,num(p.health)+30);
                        report.tendstims++;
                    }
                }
                if(n.garrisonInfirmaryUse_ointment===true){
                    canWear(p).forEach(function(key){
                        var visitKey=String(e.id)+":"+key;
                        if(ointmentApplied[visitKey]===true || num(p[key])<=0 || stock(n,"ointment")<1)return;
                        ointmentApplied[visitKey]=true;
                        n.garrisonInfirmaryStock_ointment=stock(n,"ointment")-1;
                        p[key]=Math.max(0,num(p[key])-20);
                        report.ointments++;
                    });
                }
            });
        });
        return report;
    };
}());

/* RAANA GARRISON WALLS AND POST LARA RAID V16.51 */
(function () {
    "use strict";
    var COST = [0,250000,500000,750000];
    var TOTAL = [0,25,75,150];
    setup.raanaGarrisonWallsLevelV1651 = function () {
        var N = setup.raanaNeighborEnsureV1600();
        var level=Number(N.garrisonWallsLevel);
        return Number.isFinite(level) ? Math.max(0,Math.min(3,Math.floor(level))) : 0;
    };
    setup.raanaGarrisonWallsBonusV1651 = function () {
        /* Do not inflate GuardPool, which influences non-raid systems. */
        return TOTAL[setup.raanaGarrisonWallsLevelV1651()];
    };
    setup.raanaGarrisonCanBuyWallV1651 = function (tier) {
        if (!Number.isInteger(tier) || tier<1 || tier>3) return false;
        if (!setup.raanaGarrisonRenovatedV1643()) return false;
        if (setup.raanaGarrisonWallsLevelV1651() !== tier-1) return false;
        var funds=Number(State.variables.cash);
        return Number.isFinite(funds) && funds>=COST[tier];
    };
    setup.raanaGarrisonBuyWallV1651 = function (tier) {
        /* Validate again at click-time: no repeated fee, tier skipping, or
           construction before liberation/renovation. */
        if (!setup.raanaGarrisonCanBuyWallV1651(tier)) return false;
        var V=State.variables, N=setup.raanaNeighborEnsureV1600();
        V.cash=Number(V.cash)-COST[tier];
        N.garrisonWallsLevel=tier;
        return true;
    };
}());

/* RAANA GARRISON LIGHTHOUSE V16.52 */
(function () {
    "use strict";
    var PRICE=2000000;
    function neighbor(){return setup.raanaNeighborEnsureV1600();}
    function civic(){
        var V=State.variables;
        return V && V.faction && V.faction.ikaanos ? V.faction.ikaanos : null;
    }
    function safeNumber(x){var n=Number(x);return Number.isFinite(n)?n:0;}
    function clampCity(x){return Math.max(0,Math.min(100,Math.round(safeNumber(x))));}
    setup.raanaGarrisonLighthouseBuiltV1652=function(){
        var N=neighbor();
        return !!(N && N.garrisonLighthouseBuilt===true && setup.raanaGarrisonRenovatedV1643());
    };
    setup.raanaGarrisonLighthouseOnV1652=function(){
        var N=neighbor();
        return setup.raanaGarrisonLighthouseBuiltV1652() && N.garrisonLighthouseOn===true;
    };
    setup.raanaGarrisonLighthouseCanBuildV1652=function(){
        if(!setup.raanaGarrisonRenovatedV1643() || setup.raanaGarrisonLighthouseBuiltV1652())return false;
        var money=Number(State.variables.cash);
        return Number.isFinite(money)&&money>=PRICE;
    };
    setup.raanaGarrisonLighthouseBuildV1652=function(){
        if(!setup.raanaGarrisonLighthouseCanBuildV1652())return false;
        var V=State.variables,N=neighbor();
        V.cash=Number(V.cash)-PRICE;
        N.garrisonLighthouseBuilt=true;
        N.garrisonLighthouseOn=false; /* Starts OFF; never consumes resources. */
        return true;
    };
    setup.raanaGarrisonLighthouseToggleV1652=function(){
        if(!setup.raanaGarrisonLighthouseBuiltV1652())return false;
        var N=neighbor();
        N.garrisonLighthouseOn=(N.garrisonLighthouseOn!==true);
        return true;
    };
    setup.raanaGarrisonLighthouseDailyV1652=function(){
        var V=State.variables,N=neighbor(),city=civic();
        if(!V || !N || !city)return false;
        var day=Number(V.days);
        if(!Number.isFinite(day))return false;
        day=Math.floor(day);
        /* Mark processed even if OFF: changing ON/OFF within a day cannot
           produce another daily bonus. This field lives in the save. */
        if(Number(N.garrisonLighthouseLastDayV1652)===day)return false;
        N.garrisonLighthouseLastDayV1652=day;
        if(!setup.raanaGarrisonLighthouseOnV1652())return false;
        var before={control:clampCity(city.control),prosperity:clampCity(city.prosp),corruption:clampCity(city.corruption)};
        city.control=clampCity(before.control+1);
        city.prosp=clampCity(before.prosperity+1);
        city.corruption=clampCity(before.corruption-1);
        N.garrisonLighthouseLastDeltaV1652={day:day,
            control:city.control-before.control,
            prosperity:city.prosp-before.prosperity,
            corruption:city.corruption-before.corruption};
        return true;
    };
    /* raanaPoliticsDailyTick is already called by both the normal midnight
       and Conclude Day transitions through raanaWarDailyTick. Calling the
       existing politics first preserves its roll, report, and city bounds. */
    if(typeof setup.raanaPoliticsDailyTick!=="function")throw new Error("V16.52 requires the V15.10 daily politics engine");
    if(setup.raanaPoliticsDailyTick._raanaGarrisonLighthouseWrapped!==true){
        var oldDaily=setup.raanaPoliticsDailyTick;
        var wrapped=function(){
            var report=oldDaily.apply(this,arguments);
            setup.raanaGarrisonLighthouseDailyV1652();
            return report;
        };
        wrapped._raanaGarrisonLighthouseWrapped=true;
        setup.raanaPoliticsDailyTick=wrapped;
    }
}());

/* RAANA GARRISON COMMANDER MILITARY FOUNDATION V16.53 */
(function(){
    "use strict";
    var COST=350000, JOB=811, ROLES=["military","politics","economy"];
    function V(){return State.variables;}
    function N(){return setup.raanaNeighborEnsureV1600();}
    function num(x){var v=Number(x);return Number.isFinite(v)?v:0;}
    function day(){return Math.floor(num(V().days));}
    function integer(x){return Number.isInteger(Number(x))?Number(x):null;}
    function built(){return !!(setup.raanaGarrisonRenovatedV1643()&&N()&&N().garrisonCommanderQuartersBuilt===true);}
    function room(id){
        var v=V(),n=integer(id),root=v.npc,slots=v.slot;
        if(n===null||n<1||!root||!Array.isArray(slots))return null;
        var npc=root["av"+n];
        if(!npc||typeof npc!=="object"||num(npc.actnpc)!==n-1||num(npc.state)<1)return null;
        var ordinary=typeof setup.raanaNinaVisibleSlotLimitV1644==="function"?setup.raanaNinaVisibleSlotLimitV1644():64;
        var extra=typeof setup.raanaGarrisonDormMaxSlotV1645==="function"?setup.raanaGarrisonDormMaxSlotV1645():136;
        for(var k=1;k<=Math.max(ordinary,extra);k++){
            if(k>=129&&k<=136)continue;
            if(k>ordinary&&k<137)continue;
            if(k>=137&&k>extra)continue;
            if(num(slots[k])===n)return npc;
        }
        return null;
    }
    function validRole(x){return ROLES.indexOf(x)>=0;}
    function live(){
        var n=N(),id=integer(n.garrisonCommanderId),npc=room(id);
        if(!built()||!npc||num(npc.dayblock)!==JOB||!validRole(npc.raanaCommanderCareerV1653))return null;
        return {id:id,npc:npc,role:npc.raanaCommanderCareerV1653};
    }
    function name(e){return e?String(e.npc.girlname||"NPC")+" "+String(e.npc.last||""):"Unassigned";}
    function eligible(npc){
        return !!(npc&&num(npc.age)>=18&&num(npc.masterlove)>=50&&num(npc.warfame)>=300&&
          Math.max(num(npc.str),num(npc.dex),num(npc.melee),num(npc.ranged))>=130&&num(npc.dayblock)===0);
    }
    function canChange(){
        var last=N().garrisonCommanderLastAppointmentDayV1653;
        return last===undefined||last===null||day()-num(last)>=30;
    }
    function steps(value,neutral,width){return Math.trunc((num(value)-neutral)/width);}
    function chance(raw){return Math.max(0,Math.min(100,Math.round(raw)));}
    function militaryChance(npc){return chance(50+2*(steps(npc.admin,100,10)+steps(npc.int,100,10)+steps(npc.str,100,10)));}
    function politicsChance(npc){return chance(50+2*(steps(npc.int,100,10)+steps(npc.warfame,1800,150)));}
    function economyChance(npc){return chance(50+2*(steps(npc.melee,130,10)+steps(npc.ranged,130,10)+steps(npc.str,130,10)));}
    function cooldown(last,length){return last===undefined||last===null||day()-num(last)>=length;}
    function standingEnemy(key){return typeof setup.raanaWarAtWarWithDomain==="function" && setup.raanaWarAtWarWithDomain(key)===true;}
    function targets(){
        var list=[],keys={};
        if(typeof setup.raanaWarTargetList==="function"){
            setup.raanaWarTargetList("mc").forEach(function(t){if(t&&t.key){keys[t.key]=true;list.push({key:t.key,name:t.name,enemy:standingEnemy(t.key),power:num(t.power)});}});
        }
        if(typeof setup.raanaWarControllableActors==="function"){
            setup.raanaWarControllableActors().forEach(function(t){
                if(t&&t.key&&t.key!=="mc"&&!keys[t.key]){keys[t.key]=true;list.push({key:t.key,name:t.name,enemy:standingEnemy(t.key),power:num(t.power)});}
            });
        }
        return list.sort(function(a,b){return String(a.name).localeCompare(String(b.name));});
    }
    function militarySpec(action,tier){
        if((action!=="guerrilla"&&action!=="defense")||(tier!=="light"&&tier!=="heavy"))return null;
        var heavy=tier==="heavy",cost=heavy?200:100;
        return {action:action,tier:tier,powerCost:cost,cashCost:cost*1000,
                delta:action==="guerrilla"?(heavy?-300:-200):(heavy?250:150)};
    }
    function powerAvailable(){
        var v=V();return Math.max(0,num(v.mcpower!==undefined?v.mcpower:v.faction&&v.faction.mc&&v.faction.mc.power));
    }
    setup.raanaCommanderQuartersBuiltV1653=built;
    setup.raanaCommanderCanBuildV1653=function(){return setup.raanaGarrisonRenovatedV1643()&&!built()&&num(V().cash)>=COST;};
    setup.raanaCommanderBuildV1653=function(){
        if(!setup.raanaCommanderCanBuildV1653())return false;
        V().cash=num(V().cash)-COST;N().garrisonCommanderQuartersBuilt=true;return true;
    };
    setup.raanaCommanderLiveV1653=live;
    setup.raanaCommanderNameV1653=function(){return name(live());};
    setup.raanaCommanderJobIdV1653=function(){return JOB;};
    setup.raanaCommanderCanReplaceV1653=canChange;
    setup.raanaCommanderCareerV1653=function(id){var npc=room(id);return npc&&validRole(npc.raanaCommanderCareerV1653)?npc.raanaCommanderCareerV1653:"";};
    setup.raanaCommanderCanOfferV1653=function(id){return built()&&!live()&&canChange()&&eligible(room(id));};
    setup.raanaCommanderAssignV1653=function(id,role){
        var npc=room(id),n=integer(id);
        if(!setup.raanaCommanderCanOfferV1653(n)||!validRole(role)||
           (npc.raanaCommanderCareerV1653&&npc.raanaCommanderCareerV1653!==role))return false;
        npc.dayblock=JOB;
        npc.raanaCommanderCareerV1653=role; /* career is never changed while NPC remains in Household */
        N().garrisonCommanderId=n;
        N().garrisonCommanderLastAppointmentDayV1653=day();
        return true;
    };
    setup.raanaCommanderResignV1653=function(id){
        var e=live();if(!e||e.id!==integer(id))return false;
        /* Do not delete the NPC's permanent chosen career on resignation. */
        N().garrisonCommanderId=null;
        return true;
    };
    setup.raanaCommanderReleaseV1653=function(id){
        var n=integer(id),root=V().npc,npc=root&&root["av"+n];
        if(N().garrisonCommanderId===n)N().garrisonCommanderId=null;
        if(!npc)return false;
        delete npc.raanaCommanderCareerV1653;return true;
    };
    setup.raanaCommanderRoleV1653=function(){var e=live();return e?e.role:"";};
    setup.raanaCommanderChanceV1653=function(role){
        var e=live();if(!e||e.role!==role)return 0;
        return role==="military"?militaryChance(e.npc):role==="politics"?politicsChance(e.npc):economyChance(e.npc);
    };
    setup.raanaCommanderRemainingV1653=function(role){
        var key=role==="military"?"garrisonCommanderMilitaryLastDayV1653":role==="politics"?"garrisonCommanderPoliticsLastDayV1653":"garrisonCommanderEconomyLastDayV1653";
        var last=N()[key],length=role==="economy"?1:7;
        return last===undefined||last===null?0:Math.max(0,length-(day()-num(last)));
    };
    setup.raanaCommanderMilitaryTargetsV1653=function(action){
        return targets().filter(function(t){return action==="defense"|| (action==="guerrilla"&&t.enemy);});
    };
    setup.raanaCommanderMilitaryPreviewV1653=function(action,tier,target){
        var s=militarySpec(action,tier),e=live(),t=s&&targets().find(function(v){return v.key===target;});
        if(!built()||!e||e.role!=="military"||!s||!t||(action==="guerrilla"&&!t.enemy))return {ok:false,reason:"Unavailable target or Military Commander."};
        if(setup.raanaCommanderRemainingV1653("military")>0)return {ok:false,reason:"Weekly operation already used."};
        if(powerAvailable()<s.powerCost||num(V().cash)<s.cashCost)return {ok:false,reason:"Not enough House Power or cash."};
        return {ok:true,spec:s,target:t,chance:militaryChance(e.npc)};
    };
    setup.raanaCommanderMilitaryExecuteV1653=function(action,tier,target){
        var p=setup.raanaCommanderMilitaryPreviewV1653(action,tier,target);
        if(!p.ok)return {ok:false,reason:p.reason};
        var v=V(),n=N(),m=typeof setup.raanaEnsureWar==="function"?setup.raanaEnsureWar():null;
        var f=typeof setup.raanaMasterFaction==="function"?setup.raanaMasterFaction(target):null;
        if(!m||!f||!Number.isFinite(num(f.power)))return {ok:false,reason:"House Power target is unavailable."};
        /* Pay BOTH resources before the success roll, including on failure. */
        v.cash=num(v.cash)-p.spec.cashCost;
        m.mcPowerDamage=Math.max(0,num(m.mcPowerDamage)+p.spec.powerCost);
        if(Number.isFinite(Number(v.mcpower)))v.mcpower=Math.max(0,num(v.mcpower)-p.spec.powerCost);
        if(v.faction&&v.faction.mc)v.faction.mc.power=Math.max(0,num(v.faction.mc.power)-p.spec.powerCost);
        n.garrisonCommanderMilitaryLastDayV1653=day();
        var success=Math.random()*100<p.chance,actual=0;
        if(success){
            var previous=Math.max(0,num(f.power));
            f.power=Math.max(0,Math.round(previous+p.spec.delta));
            actual=f.power-previous;
        }
        return {ok:true,success:success,action:action,tier:tier,target:p.target.name,
                chance:p.chance,delta:actual,spentPower:p.spec.powerCost,spentCash:p.spec.cashCost,
                message:success?"The mission succeeded.":"The mission failed."};
    };
    setup.raanaCommanderMilitaryInfoV1653=function(action,tier,target){
        var s=militarySpec(action,tier);if(!s||!live())return false;
        var title=action==="guerrilla"?"Guerrilla":"House defense";
        var description=action==="guerrilla"?
            "A raid may weaken the rival House, but the troops and funds committed are at risk.":
            "Reinforcements may improve a House's defenses, but success is not assured.";
        if(typeof Dialog!=="undefined"){
            Dialog.setup(title);
            Dialog.wiki(description+"<br><br>Power committed: "+s.powerCost+"<br>Funds: $"+s.cashCost);
            Dialog.open();return true;
        }
        return false;
    };
}());

/* RAANA GARRISON COMMANDER POLITICS V16.54 */
(function(){
    "use strict";
    var OPTIONS=[
        {id:1,name:"Anti Control",field:"control",dir:-1},
        {id:2,name:"Pro Control",field:"control",dir:1},
        {id:3,name:"Anti Prosperity",field:"prosp",dir:-1},
        {id:4,name:"Pro Prosperity",field:"prosp",dir:1},
        {id:5,name:"Anti Liberty",field:"lib",dir:-1},
        {id:6,name:"Pro Liberty",field:"lib",dir:1},
        {id:7,name:"Anti Corruption",field:"corruption",dir:-1},
        {id:8,name:"Pro Corruption",field:"corruption",dir:1}
    ];
    function V(){return State.variables;}
    function N(){return setup.raanaNeighborEnsureV1600();}
    function n(x){var v=Number(x);return Number.isFinite(v)?v:0;}
    function now(){return Math.floor(n(V().days));}
    function e(){var x=setup.raanaCommanderLiveV1653();return x&&x.role==="politics"?x:null;}
    function option(id){id=Number(id);return OPTIONS.find(function(o){return o.id===id;})||null;}
    function pct(){return setup.raanaCommanderChanceV1653("politics");}
    function rank(){var xp=n(V().courtxp);return xp<=79?1:xp<=119?2:xp<=174?3:xp<=299?4:5;}
    function eff(){return rank()>=5?6:rank()===4?5:rank()===3?4:3;}
    function costs(id){
        var o=option(id),v=V(),city=v.faction&&v.faction.ikaanos,focus=n(v.mcsenatefocus);
        if(!o||!city)return null;
        var c=0,i=0;
        function scale(f){c*=f;i*=f;}
        if(id===1){c=1000;i=7500;
            if(n(city.control)<=19)scale(2);
            if(focus===2)scale(1.5);if(focus===4)scale(.8);
        }
        else if(id===2){c=700;i=3500;
            if(focus===2)scale(.8);if(focus===4)scale(1.5);
        }
        else if(id===3){c=1000;i=7500;
            if(n(city.prosp)<=14)scale(2);
            if(focus===1)scale(1.5);if(focus===2)scale(.8);
        }
        else if(id===4){c=1000;i=7500;
            if(n(city.prosp)<=24){c-=200;i-=1000;}
            if(focus===1)scale(.8);if(focus===2)scale(1.5);
        }
        else if(id===5){c=500;i=3500;
            if(n(city.lib)<=24)scale(2);
            if(focus===3)scale(.8);
        }
        else if(id===6){c=3000;i=12000;
            if(n(city.lib)>=75)scale(2);
            if(focus===3)scale(1.5);
        }
        else if(id===7){c=2000;i=7000;
            if(n(city.corruption)>=75)scale(2);
            if(focus===3)scale(1.5);
        }
        else if(id===8){c=500;i=4000;
            if(n(city.corruption)<=24)scale(2);
            if(focus===3)scale(.8);
        }
        /* Court2's final vanilla Palace Rating multiplier is 0.5. */
        c=Math.round(c*.5);i=Math.round(i);
        return {palaceEquivalent:c,influence:i,cash:c*50,effect:eff(),name:o.name};
    }
    function bound(x){return Math.max(0,Math.min(100,Math.round(n(x))));}
    function addPower(name,amount,condition){
        var f=V().faction&&V().faction[name];
        if(f&&(!condition||condition(n(f.power))))f.power=n(f.power)+amount;
    }
    function apply(id,amount){
        var v=V(),f=v.faction,c=f.ikaanos;
        if(id===1){
            addPower("kymanto",amount*20,function(x){return x<=800;});
            addPower("cyker",amount*10,function(x){return x<=1200;});
            addPower("ter",amount*14,function(x){return x<=800;});
            addPower("viking",amount*20,function(x){return x<=1200;});
            addPower("bandit",amount*25,function(x){return x<=4900;});
            c.money=n(c.money)+250000;
        }
        if(id===2){c.money=n(c.money)-250000;}
        if(id===3){v.goldprice=n(v.goldprice)+5;c.money=n(c.money)+350000;}
        if(id===4){if(n(c.control)>=90)c.control=n(c.control)-1;c.money=n(c.money)-800000;}
        if(id===5){if(n(c.corruption)<=24)c.corruption=n(c.corruption)+1;}
        if(id===6){
            if(n(c.corruption)>=50)c.corruption=n(c.corruption)-1;
            addPower("moon",amount*20,function(x){return x<=3900;});
        }
        if(id===7){
            if(n(c.lib)<=24)c.lib=n(c.lib)+1;
            if(n(v.mcsenateask)===5&&v.mcsenateask2===true){
                delete v.mcsenateask;delete v.mcsenateask2;delete v.mcsenateask3;
                v.ownartifact3=n(v.ownartifact3)+15;
            }
        }
        if(id===8){
            if(n(c.lib)>=50)c.lib=n(c.lib)-1;
            addPower("kymanto",amount*50,function(x){return x<=1000;});
            addPower("ter",amount*18,function(x){return x<=1000;});
            if(n(v.weatherroll)<=3)addPower("viking",amount*10,function(x){return x<=800;});
            if(n(v.mcsenateask)===6&&v.mcsenateask2===true){
                delete v.mcsenateask;delete v.mcsenateask2;delete v.mcsenateask3;
                v.ownstimb=n(v.ownstimb)+50;v.ownointment=n(v.ownointment)+200;
            }
        }
        var o=option(id);c[o.field]=bound(n(c[o.field])+o.dir*amount);
        ["control","prosp","lib","corruption"].forEach(function(k){c[k]=bound(c[k]);});
    }
    setup.raanaCommanderPoliticsOptionsV1654=function(){return OPTIONS.slice();};
    setup.raanaCommanderPoliticsCostsV1654=costs;
    setup.raanaCommanderPoliticsPreviewV1654=function(id){
        var o=option(id),s=costs(id),v=V();
        if(!o||!e()||!s)return {ok:false,reason:"Politics Commander unavailable."};
        if(setup.raanaCommanderRemainingV1653("politics")>0)return {ok:false,reason:"Weekly Politics operation already used."};
        if(n(v.cash)<s.cash||n(v.credit)<s.influence)return {ok:false,reason:"Not enough cash or Influence."};
        return {ok:true,option:o,cost:s,chance:pct()};
    };
    setup.raanaCommanderPoliticsRunV1654=function(id){
        var p=setup.raanaCommanderPoliticsPreviewV1654(id);
        if(!p.ok)return {ok:false,reason:p.reason};
        var v=V();
        v.cash=n(v.cash)-p.cost.cash;
        v.credit=n(v.credit)-p.cost.influence;
        N().garrisonCommanderPoliticsLastDayV1653=now();
        var success=Math.random()*100<p.chance;
        if(success)apply(id,p.cost.effect);
        return {ok:true,success:success,option:p.option.name,chance:p.chance,
                delta:success?p.cost.effect*p.option.dir:0,spentCash:p.cost.cash,spentInfluence:p.cost.influence,
                message:success?"The proposal was accepted.":"The proposal was rejected."};
    };
    setup.raanaCommanderPoliticsInfoV1654=function(id){
        var s=costs(id),p=option(id);if(!s||!p||!e())return false;
        if(typeof Dialog!=="undefined"){
            Dialog.setup(p.name);
            Dialog.wiki("The Commander will bring this proposal before influential figures in the city. "+
                "The attempt may fail, but the promised funds and Influence will still be spent."+
                "<br><br>Funds: $"+s.cash+"<br>Influence: "+s.influence);
            Dialog.open();return true;
        }
        return false;
    };
}());

/* RAANA GARRISON COMMANDER ECONOMY CRIMINAL MISSIONS V16.55 */
(function(){
    "use strict";
    function V(){return State.variables;}
    function N(){return setup.raanaNeighborEnsureV1600();}
    function num(x){var v=Number(x);return Number.isFinite(v)?v:0;}
    function die(max){return 1+Math.floor(Math.random()*max);}
    function day(){return Math.floor(num(V().days));}
    function chief(){var e=setup.raanaCommanderLiveV1653();return e&&e.role==="economy"?e:null;}
    function pool(){return Math.max(0,Math.round(num(V().guardpool)));}
    function guards(){
        var r=V().npc,out=[];if(!r||typeof r!=="object")return out;
        Object.keys(r).forEach(function(key){
            var m=/^av([1-9][0-9]*)$/.exec(key);if(!m)return;
            var id=Number(m[1]),npc=r[key];
            if(!npc||num(npc.actnpc)!==id-1||num(npc.state)<1||num(npc.health)<1)return;
            /* The same three guard jobs contributing to vanilla GuardPool. */
            if([16,17,34].indexOf(num(npc.dayblock))===-1)return;
            out.push({id:id,npc:npc});
        });
        return out.sort(function(a,b){return a.id-b.id;});
    }
    function gain(){
        /* The 300 guard-power neutral level and 2% per complete 20 points. */
        var steps=Math.trunc((pool()-300)/20);
        return Math.max(0,Math.round(500*(1+steps*.02)));
    }
    function hurt(){
        /* RAANA COMMANDER ECONOMY FIVE INJURED GUARDS V16.62 */
        var roster=guards(),remaining=die(5),results=[];
        /* Vanilla escape pattern: a 9-in-15 per-guard chance and a random
           1..15 health injury, reduced by equipment, with at most five affected guards.
           Unlike the escape, the mission has no specific attacker modifiers. */
        roster.forEach(function(entry){
            if(remaining<=0||die(15)>9)return;
            var p=entry.npc,amount=die(15),armor=String(p.armorwear||"");
            if(["hulc","duraplate","wega"].indexOf(armor)>=0)amount-=10;
            else if(["combat","weave","stealth"].indexOf(armor)>=0)amount-=5;
            amount=Math.max(1,amount);
            var before=Math.max(0,num(p.health));
            p.health=Math.max(0,before-amount);
            results.push({id:entry.id,name:String(p.girlname||"NPC"),healthLost:before-p.health});
            remaining--;
        });
        return results;
    }
    setup.raanaCommanderEconomyGuardsV1655=function(){return guards().map(function(g){return {id:g.id,name:String(g.npc.girlname||"NPC")};});};
    setup.raanaCommanderEconomyGuardPoolV1655=pool;
    setup.raanaCommanderEconomyIncomeV1655=gain;
    setup.raanaCommanderEconomyPreviewV1655=function(){
        var e=chief();if(!e)return {ok:false,reason:"Economy Commander unavailable."};
        if(setup.raanaCommanderRemainingV1653("economy")>0)return {ok:false,reason:"Criminal mission already attempted today."};
        return {ok:true,chance:setup.raanaCommanderChanceV1653("economy"),guardpool:pool(),gain:gain(),guards:guards().length};
    };
    setup.raanaCommanderEconomyRunV1655=function(){
        var p=setup.raanaCommanderEconomyPreviewV1655();if(!p.ok)return {ok:false,reason:p.reason};
        var v=V(),n=N(),success=Math.random()*100<p.chance,report={ok:true,success:success,
            chance:p.chance,guardpool:p.guardpool,gain:0,controlLoss:0,prosperityLoss:0,
            influenceLost:0,standingLost:0,injuries:[]};
        n.garrisonCommanderEconomyLastDayV1653=day();
        if(success){
            v.cash=num(v.cash)+p.gain;
            report.gain=p.gain;
            if(Math.random()<.5&&v.faction&&v.faction.ikaanos){
                var city=v.faction.ikaanos,oldC=num(city.control),oldP=num(city.prosp);
                city.control=Math.max(0,Math.min(100,Math.round(oldC-1)));
                city.prosp=Math.max(0,Math.min(100,Math.round(oldP-1)));
                report.controlLoss=oldC-city.control;report.prosperityLoss=oldP-city.prosp;
            }
            report.message="The mission succeeded. The guards brought back $"+p.gain+".";
        }else{
            var before=Math.max(0,num(v.credit));v.credit=Math.max(0,before-2500);
            report.influenceLost=before-v.credit;
            if(Math.random()<.001&&v.faction&&v.faction.ikaanos){
                var standing=Math.max(0,num(v.faction.ikaanos.standing));
                v.faction.ikaanos.standing=Math.max(0,standing-1);
                report.standingLost=standing-v.faction.ikaanos.standing;
            }
            report.injuries=hurt();
            report.message="The mission failed. The authorities may have taken notice.";
        }
        return report;
    };
    setup.raanaCommanderEconomyInfoV1655=function(){
        if(!chief())return false;
        if(typeof Dialog!=="undefined"){
            Dialog.setup("Criminal mission");
            Dialog.wiki("Your Commander can send a small party on a discreet operation. "+
                "A successful venture may bring in money; failure can draw the attention of the authorities and leave your men wounded.");
            Dialog.open();return true;
        }
        return false;
    };
}());

/* RAANA TITAN GENERIC ADDICTION V16.58 */
(function () {
    "use strict";
    function validCombat(combat) {
        return [44, 45, 46, 48, 92, 93, 94].indexOf(Number(combat)) !== -1;
    }
    function roll(lo, hi) {
        return Math.floor(Math.random() * (hi - lo + 1)) + lo;
    }
    function traitsFor(combat, enemySlot) {
        if (!validCombat(combat) || enemySlot < 1 || enemySlot > 5) return null;
        var V = State.variables;
        if (!V.raanaTitanOrdinaryAddictionV1658 || typeof V.raanaTitanOrdinaryAddictionV1658 !== "object") {
            V.raanaTitanOrdinaryAddictionV1658 = {};
        }
        var key = String(Number(combat));
        if (!V.raanaTitanOrdinaryAddictionV1658[key]) {
            /* Exactly two *enemy positions* in this five-person squad, not two
               randomly selected captives after the combat. Persist across saves. */
            var a = [1, 2, 3, 4, 5];
            for (var i = a.length - 1; i > 0; i--) {
                var j = roll(0, i), tmp = a[i]; a[i] = a[j]; a[j] = tmp;
            }
            var selection = {};
            for (var t = 0; t < 2; t++) {
                selection[String(a[t])] = {type: roll(1, 6), strength: roll(10, 65)};
            }
            V.raanaTitanOrdinaryAddictionV1658[key] = selection;
        }
        var out = V.raanaTitanOrdinaryAddictionV1658[key][String(enemySlot)];
        return out ? {type: out.type, strength: out.strength} : null;
    }
    setup.raanaTitanRecordCaptureV1658 = function (combat, enemySlot, index, multiple) {
        if (!validCombat(combat)) return false;
        var V = State.variables;
        var payload = traitsFor(combat, Number(enemySlot));
        if (multiple) {
            if (!Array.isArray(V.raanaTitanCapMaleV1658)) V.raanaTitanCapMaleV1658 = [];
            V.raanaTitanCapMaleV1658[index] = payload;
        } else {
            V.raanaTitanCapMaleSingleV1658 = payload;
        }
        return !!payload;
    };
    setup.raanaTitanReadCaptureV1658 = function (multiple, index) {
        var V = State.variables, payload;
        if (Number(multiple) === 1) {
            var a = V.raanaTitanCapMaleV1658;
            payload = Array.isArray(a) ? a[Number(index)] : null;
        } else {
            payload = V.raanaTitanCapMaleSingleV1658;
        }
        return payload && Number(payload.type) >= 1 && Number(payload.type) <= 6 &&
            Number(payload.strength) >= 10 && Number(payload.strength) <= 65
            ? {type: Number(payload.type), strength: Number(payload.strength)} : null;
    };
    setup.raanaTitanPairV1658 = traitsFor; /* inspection/test helper; no UI calls */
}());

/* RAANA LARA FINAL VICTORY NEXT-DAY CONTROL V16.61 */
(function () {
    "use strict";
    setup.raanaLaraControlDayTickV1661 = function () {
        var v=State.variables;
        if (!v || typeof setup.raanaNeighborEnsureV1600!=="function") return false;
        var n=setup.raanaNeighborEnsureV1600();
        if (!n || n.laraControlAwardedV1661===true || n.laraControlVictoryDayV1661===undefined) return false;
        var today=Number(v.days), victory=Number(n.laraControlVictoryDayV1661);
        if (!Number.isFinite(today) || !Number.isFinite(victory) || today<victory+1) return false;
        if (n.houseUnlocked!==true || Number(n.boss)!==0) return false;
        var city=v.faction && v.faction.ikaanos;
        if (!city || !Number.isFinite(Number(city.control))) return false;
        city.control=Math.max(0,Math.min(100,Number(city.control)+5));
        n.laraControlAwardedV1661=true;
        n.laraControlAwardDayV1661=today;
        return true;
    };
}());

/* RAANA URBAN TITANS COLLATION V16.69 */
(function () {
    'use strict';
    /* A single reusable name is chosen for each generic opponent per save. */
    var names = [
        'Rydan Holt','Teven Marrow','Kellan Roft','Drex Vane','Marek Solt',
        'Jarven Pike','Harlan Mott','Silas Greve','Oren Strake','Kian Mercer',
        'Tarek Vossel','Darrin Kell','Eron Kade','Mason Reik','Varo Senn',
        'Nolan Crest','Jarik Vale','Edrin Hask','Renzo Tal','Bren Hallik',
        'Cyrus Rall','Dagen Wolf','Caden Brist','Arven Kell','Derrik Sorn',
        'Korin Dhal','Lowen Tess','Tharen Reeve','Borin Holt','Garron Mire'
    ];
    var femaleNames = ['Rena Vale','Mira Horne','Sella Kade','Leora Voss','Talia Noren','Iris Mercer','Arden Faye'];
    setup.raanaTitanGenericNameV1669 = function (combat, slot) {
        var N = [92,93,94].indexOf(combat)>=0 ? setup.raanaLaraExpeditionV1697().expedition : setup.raanaNeighborEnsureV1600();
        if (!N.genericNamesV1669) N.genericNamesV1669 = {};
        var key = String(combat) + ':' + String(slot);
        if (N.genericNamesV1669[key]) return N.genericNamesV1669[key];
        var used = Object.keys(N.genericNamesV1669).map(function (k) { return N.genericNamesV1669[k]; });
        var available = names.filter(function (n) { return used.indexOf(n) < 0; });
        var female = (combat === 44 || combat === 45 || combat === 92 || combat === 93) && slot === 4;
        var pool = female ? femaleNames : names;
        var allowed = pool.filter(function (n) { return used.indexOf(n) < 0; });
        var list = allowed.length ? allowed : pool;
        var pick = list[Math.floor(Math.random() * list.length)];
        N.genericNamesV1669[key] = pick;
        return pick;
    };
    /* Check the actual House slots, never count Manhunter-only page 17. */
    setup.raanaHouseHasAddSlotV1669 = function () {
        var V = State.variables, slots = V.slot || [];
        for (var i = 1; i <= 128; i++) {
            var permitted = i <= 64 ||
                (i <= 80 && V.bigdorms === true) ||
                (i <= 96 && V.exhouse === true) ||
                (i <= 128 && V.ownannex2 === true);
            if (permitted && Number(slots[i]) === 0) return true;
        }
        if (typeof setup.raanaGarrisonEnsureSlotsV1645 === 'function') setup.raanaGarrisonEnsureSlotsV1645();
        var max = typeof setup.raanaGarrisonDormMaxSlotV1645 === 'function' ?
            setup.raanaGarrisonDormMaxSlotV1645() : 136;
        for (var j = 137; j <= max; j++) {
            if (Number(slots[j]) === 0) return true;
        }
        return false;
    };
    /* This also repairs Lara/Vera already in Household in old saves: the
       vanilla's CallPic and all other scene assets use npc.girlid. */
    setup.raanaTitanSyncAvV1669 = function () {
        var V = State.variables, list = V.npc;
        if (!list || typeof list !== 'object') return;
        Object.keys(list).forEach(function (k) {
            var n = list[k];
            if (!n || typeof n !== 'object') return;
            if (n.raanaFirstTitan === true) n.girlid = setup.raanaNeighborFirstTitanV1606().girlid;
            if (n.raanaVeraKestrel === true) n.girlid = setup.raanaVeraKestrelV1617().girlid;
        });
    };
    /* V16.58 carried dependencies only via the male captive queue. */
    setup.raanaTitanRecordFemaleCaptureV1669 = function (combat, slot, index, multiple) {
        if ([44,45,46,48,92,93,94].indexOf(Number(combat)) === -1) return false;
        var V = State.variables;
        var result = setup.raanaTitanPairV1658(combat, slot);
        if (multiple) {
            if (!Array.isArray(V.raanaTitanCapFemaleV1669)) V.raanaTitanCapFemaleV1669 = [];
            V.raanaTitanCapFemaleV1669[Number(index)] = result;
        } else {
            V.raanaTitanCapFemaleSingleV1669 = result;
        }
        return !!result;
    };
    setup.raanaTitanReadFemaleCaptureV1669 = function (multiple, index) {
        var V = State.variables;
        if (Number(multiple) === 1) {
            var list = V.raanaTitanCapFemaleV1669;
            return Array.isArray(list) ? (list[Number(index)] || null) : null;
        }
        return V.raanaTitanCapFemaleSingleV1669 || null;
    };
}());

/* RAANA FIRST TITAN FINALE HOTFIX V16.70 */
(function () {
    'use strict';
    /* One finalization for combat 47 (not combat 49's first duel).
       This can also repair old saves that entered victory without closing the quest. */
    setup.raanaLaraFinalizeVictoryV1670 = function () {
        var V = State.variables;
        if (Number(V.combat) !== 47 || Number(V.action) !== 99) return false;
        var N = setup.raanaNeighborEnsureV1600();
        if (N.bossFinalizedV1670 !== true) {
            if (N.laraControlVictoryDayV1661 === undefined || N.laraControlVictoryDayV1661 === null) {
                N.laraControlVictoryDayV1661 = Number(V.days) || 0;
                N.laraControlAwardedV1661 = false;
            }
            N.bossFinalizedV1670 = true;
        }
        N.boss = 0;
        N.houseUnlocked = true;
        N.assaultActive = true;
        setup.raanaNeighborClearOccupationRaidsV1609();
        return true;
    };
    /* Use the SAME male/female capture arrays as vanilla, not automatic Household insertion.
       Idempotent: if combat already captured an NPC, preserve the existing entry. */
    setup.raanaLaraLieutenantCapturesV1670 = function () {
        var V = State.variables;
        if (Number(V.combat) !== 47 || Number(V.action) !== 99) return;
        if (V.raanaLaraRoute !== 'duel_second' && V.raanaLaraRoute !== 'duel_surrender') return;
        if (Number(V.dd) !== 1) return; /* the vanilla multiple-captive option */
        if (!Array.isArray(V.capnamemale)) V.capnamemale = [];
        if (!Array.isArray(V.capmaleid)) V.capmaleid = [];
        if (!Array.isArray(V.capnamefemale)) V.capnamefemale = [];
        if (!Array.isArray(V.capfemaleid)) V.capfemaleid = [];
        [
            {slot:1, id:373, name:'Darius Kroll', female:false},
            {slot:2, id:374, name:'Magnus Voss', female:false},
            {slot:3, id:375, name:'Ronan Harker', female:false},
            {slot:5, id:376, name:'Vera Kestrel', female:true}
        ].forEach(function (entry) {
            var nkey='enemy'+entry.slot;
            var ids=entry.female ? V.capfemaleid : V.capmaleid;
            var names=entry.female ? V.capnamefemale : V.capnamemale;
            if (Number(V[nkey+'_id']) !== entry.id) return;
            var index=ids.findIndex(function (x) {return Number(x)===entry.id;});
            if (index < 0) {
                ids.push(entry.id);
                names.push(String(V[nkey] || entry.name));
            }
            V[nkey+'_taken'] = 1;
        });
        V.nuslmale = Math.max(Number(V.nuslmale)||0, V.capmaleid.length);
        V.nuslgirl = Math.max(Number(V.nuslgirl)||0, V.capfemaleid.length);
        V.descroll6 = Math.max(Number(V.descroll6)||0, V.capmaleid.length);
        V.descroll5 = Math.max(Number(V.descroll5)||0, V.capfemaleid.length);
    };
    /* Vanilla 2 weapon pickup slots, vanilla 6/10 chance, boss's two extra
       weapon types mapped to their real inventories. Only add a missing loot item
       before UnsetCom; never reroll after visiting loot or picking an item. */
    setup.raanaLaraWeaponLootV1670 = function () {
        var V = State.variables;
        if (Number(V.combat)!==47 || Number(V.action)!==99 || V.action2!==true) return;
        var N = setup.raanaNeighborEnsureV1600();
        if (N.laraWeaponLootPreparedV1670 === true) return;
        N.laraWeaponLootPreparedV1670 = true;
        /* The First Titan always leaves at least one recoverable weapon on a
           definitive victory; other drops keep the vanilla random threshold. */
        if (Number(V.descroll) < 5) {
            if (!(Number(V.wploot1)>0) && !(Number(V.wploot2)>0) &&
                String(V.enemy4_weapon)==='dualpowerkatana' &&
                (Number(V.enemy4_state)===0 || Number(V.enemy4_taken)===1)) {
                V.wploot1=23; /* pick up manually; no automatic inventory credit */
            }
            return;
        }
        var codes={gaxe:19, cybercannon:22, dualpowerkatana:23};
        var eligible=[];
        [1,2,3,4,5].forEach(function (slot) {
            var type=String(V['enemy'+slot+'_weapon']||'');
            if (!codes[type]) return;
            if (Number(V['enemy'+slot+'_state'])===0 || Number(V['enemy'+slot+'_taken'])===1) {
                eligible.push(codes[type]);
            }
        });
        if (eligible.length===0) return;
        /* Existing vanilla drops have priority, with the unused slot made eligible
           for Lara's unique weapon and Vera's fifth-enemy weapon. */
        var used=[Number(V.wploot1),Number(V.wploot2)];
        var remaining=eligible.filter(function (c) {return used.indexOf(c)<0;});
        if (!remaining.length) return;
        var chosen=remaining[Math.floor(Math.random()*remaining.length)];
        if (!(Number(V.wploot1)>0)) V.wploot1=chosen;
        else if (!(Number(V.wploot2)>0)) V.wploot2=chosen;
    };
}());

/* RAANA LARA BATTLE INTEGRITY V16.71 */
(function () {
    'use strict';
    /* The V16.70 after-combat injection could replenish an already processed
       captive every time LootRoom was reopened. Retire that pathway. */
    setup.raanaLaraLieutenantCapturesV1670 = function () { return; };

    /* Vanilla Avatar sources and body mappings (NewRan):
       body 1 => AV100/101; body 2 => AV102..115, AV192/194.
       A first roll is stored in the persistent scripted profile and then used
       throughout capture, the household and every vanilla AV-scene.
       Old saves retain their already-stored AV. */
    var originalVera = setup.raanaVeraKestrelV1617;
    setup.raanaVeraKestrelV1617 = function () {
        var N=setup.raanaNeighborEnsureV1600();
        if (N.veraKestrel && N.veraKestrel.schema === 1) return N.veraKestrel;
        var V=originalVera();
        var pool=[100,101,102,103,104,105,107,108,109,110,111,112,113,114,115,192,194];
        var id=pool[Math.floor(Math.random()*pool.length)];
        V.girlid=id;
        V.body=(id===100 || id===101)?1:2;
        if (id===100 || id===101) {
            V.height=145+Math.floor(Math.random()*10);
            V.weight=38+Math.floor(Math.random()*10);
        } else if (id===194) {
            V.height=166+Math.floor(Math.random()*7);
            V.weight=49+Math.floor(Math.random()*7);
        } else if (id===106) {
            V.height=149+Math.floor(Math.random()*10);
            V.weight=39+Math.floor(Math.random()*5);
        } else if (id===108 || id===192) {
            V.height=150+Math.floor(Math.random()*9);
            V.weight=46+Math.floor(Math.random()*5);
        } else {
            V.height=152+Math.floor(Math.random()*9);
            V.weight=43+Math.floor(Math.random()*9);
        }
        N.veraKestrel=V;
        return V;
    };

    var malePool=[302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,318,319,320,322,323,324,325,326,327,328,329,330,338,339,340];
    setup.raanaTitanLieutenantAvV1671=function(id){
        id=Number(id);
        if (id!==373 && id!==374 && id!==375) return null;
        var N=setup.raanaNeighborEnsureV1600();
        if (!N.lieutenantAvatarV1671) N.lieutenantAvatarV1671={};
        if (!malePool.includes(Number(N.lieutenantAvatarV1671[id]))) {
            var V=State.variables;
            /* Recover already-captured characters without changing portraits. */
            var npc=V.npc || {};
            Object.keys(npc).some(function(k){
                var entry=npc[k];
                if (entry && Number(entry.raanaTitanLieutenant)===id && malePool.includes(Number(entry.girlid))) {
                    N.lieutenantAvatarV1671[id]=Number(entry.girlid); return true;
                }
                return false;
            });
            if (!N.lieutenantAvatarV1671[id]) {
                N.lieutenantAvatarV1671[id]=malePool[Math.floor(Math.random()*malePool.length)];
            }
        }
        return N.lieutenantAvatarV1671[id];
    };

    /* Synchronize ONLY our scripted characters, never vanilla. Called by
       existing IniTop hook; follows the vanilla npc.girlid -> SlavePics/CallPic
       image-folder pipeline. */
    setup.raanaTitanSyncAvV1669=function(){
        var V=State.variables, list=V.npc;
        if (!list || typeof list!=='object') return;
        Object.keys(list).forEach(function(k){
            var npc=list[k]; if (!npc || typeof npc!=='object') return;
            if (npc.raanaFirstTitan===true) npc.girlid=setup.raanaNeighborFirstTitanV1606().girlid;
            if (npc.raanaVeraKestrel===true) npc.girlid=setup.raanaVeraKestrelV1617().girlid;
            if (npc.raanaMerchantDaughter===true) npc.girlid=setup.raanaMerchantDaughterProfileV1608().girlid;
            if ([373,374,375].includes(Number(npc.raanaTitanLieutenant))) {
                npc.girlid=setup.raanaTitanLieutenantAvV1671(npc.raanaTitanLieutenant);
            }
        });
    };

    /* Surrender is not a fight. Register its four voluntarily surrendered
       lieutenants once, at the actual player's continue-click. No loot
       render is permitted to reconstruct a captive queue. */
    setup.raanaLaraSurrenderV1671 = function () {
        var V = State.variables;
        if (V.raanaLaraRoute !== 'duel' || Number(V.combat) !== 49 || Number(V.dd) !== 1) return;
        var N = setup.raanaNeighborEnsureV1600();
        if (N.surrenderedV1671 === true) return;
        if (!Array.isArray(V.capmaleid)) V.capmaleid = [];
        if (!Array.isArray(V.capnamemale)) V.capnamemale = [];
        if (!Array.isArray(V.capfemaleid)) V.capfemaleid = [];
        if (!Array.isArray(V.capnamefemale)) V.capnamefemale = [];
        [
            {id:373,name:'Darius Kroll',slot:1,female:false},
            {id:374,name:'Magnus Voss',slot:2,female:false},
            {id:375,name:'Ronan Harker',slot:3,female:false},
            {id:376,name:'Vera Kestrel',slot:5,female:true}
        ].forEach(function (item) {
            var ids = item.female ? V.capfemaleid : V.capmaleid;
            var names = item.female ? V.capnamefemale : V.capnamemale;
            if (ids.some(function(x){return Number(x)===item.id;})) return;
            ids.push(item.id); names.push(item.name);
            V['enemy'+item.slot+'_taken']=1;
            if (item.female) { V.nuslgirl=(Number(V.nuslgirl)||0)+1; V.descroll5=(Number(V.descroll5)||0)+1; }
            else { V.nuslmale=(Number(V.nuslmale)||0)+1; V.descroll6=(Number(V.descroll6)||0)+1; }
        });
        N.surrenderedV1671 = true;
    };

    /* Resolve special incapacitation ONLY as the enemy falls in CombatRoll;
       never grant people from PostCombat or a second rendering of LootRoom.
       The ordinary per-hit vanilla KO branch handles most direct attacks;
       this reconciles collateral/AOE hits on the same action. */
    setup.raanaLaraResolveCombatKO_V1671 = function () {
        var V=State.variables;
        if (Number(V.combat)!==47 || V.raanaLaraRoute!=='duel_second' || Number(V.dd)!==1) return;
        if (!Array.isArray(V.capmaleid)) V.capmaleid=[];
        if (!Array.isArray(V.capnamemale)) V.capnamemale=[];
        if (!Array.isArray(V.capfemaleid)) V.capfemaleid=[];
        if (!Array.isArray(V.capnamefemale)) V.capnamefemale=[];
        [
            {slot:1,id:373,name:'Darius Kroll',female:false},
            {slot:2,id:374,name:'Magnus Voss',female:false},
            {slot:3,id:375,name:'Ronan Harker',female:false},
            {slot:5,id:376,name:'Vera Kestrel',female:true}
        ].forEach(function(entry){
            var stem='enemy'+entry.slot;
            if (Number(V[stem+'_id'])!==entry.id || Number(V[stem+'_health'])>0 || Number(V[stem+'_state'])>0) return;
            if (Number(V[stem+'_taken'])===1) return;
            var ids=entry.female?V.capfemaleid:V.capmaleid;
            var names=entry.female?V.capnamefemale:V.capnamemale;
            var count=entry.female?(Number(V.nuslgirl)||0):(Number(V.nuslmale)||0);
            var limit=entry.female?(Number(V.femalelimit)||0):(Number(V.malelimit)||0);
            if (limit<=0 || count>=limit) return; /* preserve vanilla capture capacity */
            if (!ids.some(function(x){return Number(x)===entry.id;})) {
                ids.push(entry.id); names.push(entry.name);
                if (entry.female){ V.nuslgirl=count+1; V.descroll5=(Number(V.descroll5)||0)+1; }
                else{ V.nuslmale=count+1; V.descroll6=(Number(V.descroll6)||0)+1; }
            }
            V[stem+'_taken']=1;
        });
    };
}());

/* RAANA GARRISON HOUSEHOLD TRUE CAPACITY V16.73 */
(function(){
  'use strict';
  setup.raanaGarrisonVanillaCapV1673=function(){
    var v=State.variables;
    if(v.ownannex2===true) return 128;
    if(v.exhouse===true) return 96;
    if(v.bigdorms===true) return 80;
    return 64;
  };
  setup.raanaGarrisonHouseCapacityV1673=function(){
    var level=setup.raanaGarrisonDormLevelV1645();
    return setup.raanaGarrisonVanillaCapV1673()+8*level;
  };
  setup.raanaGarrisonHouseOccupiedV1673=function(){
    var v=State.variables, slots=v.slot||[], base=setup.raanaGarrisonVanillaCapV1673(),
        max=setup.raanaGarrisonDormMaxSlotV1645(), n=0;
    for(var i=1;i<=base;i++) if(Number(slots[i])>0) n++;
    for(var j=137;j<=max;j++) if(Number(slots[j])>0) n++;
    return n;
  };
  setup.raanaGarrisonHasHouseSlotV1673=function(){
    var v=State.variables, slots=v.slot||[], base=setup.raanaGarrisonVanillaCapV1673();
    if(typeof setup.raanaGarrisonEnsureSlotsV1645==='function') setup.raanaGarrisonEnsureSlotsV1645();
    for(var i=1;i<=base;i++) if(Number(slots[i])===0) return true;
    var max=setup.raanaGarrisonDormMaxSlotV1645();
    for(var j=137;j<=max;j++) if(Number(slots[j])===0) return true;
    return false;
  };
})();

/* RAANA BUSINESS REROLL AND GARRISON ROLES V16.76 */
(function () {
    'use strict';
    /* Keep the actual boss' combat snapshot intact. A captive is rolled through
       the same original distribution only on entering vanilla Captive/NewRan. */
    setup.raanaTitanBusinessRollV1676 = function (id) {
        id=Number(id);
        if (id!==371 && id!==376) return null;
        var N=setup.raanaNeighborEnsureV1600();
        var key=id===371?'firstTitan':'veraKestrel';
        var stored=N[key], rolled, attempt=0;
        /* Preserve the combat character's original variant. Rejection sampling
           uses the original generator unchanged, so the numerical distribution
           within that variant stays faithful to the approved profile. */
        var choices=id===371 ? ['Ghost Blade','Blood Queen','Cold Commander'] :
            ['Precise Killer','Street Predator','Plasma Specialist'];
        var variant=stored && choices.includes(stored.variant) ? stored.variant : null;
        try {
            do {
                delete N[key];
                rolled=(id===371 ? setup.raanaNeighborFirstTitanV1606() : setup.raanaVeraKestrelV1617());
                attempt++;
            } while (variant && rolled.variant!==variant && attempt<64);
        } finally {
            if (stored===undefined) delete N[key];
            else N[key]=stored;
        }
        return rolled;
    };
    /* Old captures retain their existing avatar; a newly acquired Lara/Vera
       must never be overwritten by the older combat-profile AV repair hook. */
    var oldSync=setup.raanaTitanSyncAvV1669;
    setup.raanaTitanSyncAvV1669=function () {
        var V=State.variables, list=V.npc, protectedAV=[];
        if (list && typeof list==='object') {
            Object.keys(list).forEach(function (key) {
                var n=list[key];
                if (n && n.raanaBusinessRolledV1676===true) {
                    protectedAV.push({npc:n,av:n.girlid});
                }
            });
        }
        oldSync();
        protectedAV.forEach(function (entry) { entry.npc.girlid=entry.av; });
    };
    setup.raanaGarrisonRoleAvailableV1676=function (role,group,index) {
        index=Number(index);
        if (!Number.isInteger(index) || index<0) return false;
        if (role==='teacher' || role==='student') {
            return setup.raanaGarrisonYardCandidatesV1646(role,group).some(function (e) {
                return e.i===index;
            });
        }
        if (role==='medic') {
            return setup.raanaGarrisonInfirmaryCandidatesV1648().some(function (e) {
                return e.id===index+1;
            });
        }
        return false;
    };
}());

/* RAANA LARA VERA AV AND RONAN FIX V16.78 */
(function () {
    'use strict';
    /* Repair only the scripted Ronan captive (ID 375), including legacy saves. */
    setup.raanaTitanRepairCapturedNamesV1678 = function () {
        var V = State.variables, taken = V.taken;
        if (!taken || typeof taken !== 'object') return;
        for (var i = 1; i <= 9; i++) {
            var entry = taken['slot' + i];
            if (entry && Number(entry.id) === 375 && Number(entry.state) === 1 &&
                entry.name !== 'Ronan Harker') entry.name = 'Ronan Harker';
        }
    };
}());

/* RAANA GARRISON JOB AND ART INTEGRITY V16.82 */
(function(){
    "use strict";
    var codes={teacher:812,student:813,medic:814};
    function list(){var v=State.variables;return v&&v.npc&&typeof v.npc==='object'?v.npc:null;}
    function byIndex(i){var a=list();if(!a||!Number.isInteger(Number(i)))return null;
        i=Number(i);return a['av'+(i+1)]|| (Array.isArray(a)?a[i]:null);}
    function valid(n){return n&&typeof n==='object'&&Number(n.state)>=1;}
    function has(n,field){return Number(n[field])===1||Number(n[field])===2;}
    function clear(n){delete n.raanaGarrisonYardTeacherV1646;
        delete n.raanaGarrisonYardStudentV1646;
        delete n.raanaGarrisonInfirmaryMedicV1648;
        delete n.raanaGarrisonInfirmaryModeV1648;}
    setup.raanaGarrisonNormalizeJobsV1682=function(){
        var a=list();if(!a)return;
        Object.keys(a).forEach(function(k){var n=a[k];if(!valid(n))return;
            var t=has(n,'raanaGarrisonYardTeacherV1646');
            var s=has(n,'raanaGarrisonYardStudentV1646');
            var m=n.raanaGarrisonInfirmaryMedicV1648===true;
            var d=Number(n.dayblock)||0;
            // Existing players: convert old role-only assignments to exclusive
            // jobs. Preserve any other day job instead of silently replacing it.
            if(d===0){
                if(t){n.dayblock=codes.teacher;delete n.raanaGarrisonYardStudentV1646;
                    delete n.raanaGarrisonInfirmaryMedicV1648;delete n.raanaGarrisonInfirmaryModeV1648;}
                else if(s){n.dayblock=codes.student;delete n.raanaGarrisonInfirmaryMedicV1648;
                    delete n.raanaGarrisonInfirmaryModeV1648;}
                else if(m)n.dayblock=codes.medic;
            }else if(d===codes.teacher){
                if(!t){n.dayblock=0;clear(n);}else{
                    delete n.raanaGarrisonYardStudentV1646;
                    delete n.raanaGarrisonInfirmaryMedicV1648;delete n.raanaGarrisonInfirmaryModeV1648;}
            }else if(d===codes.student){
                if(!s){n.dayblock=0;clear(n);}else{
                    delete n.raanaGarrisonYardTeacherV1646;
                    delete n.raanaGarrisonInfirmaryMedicV1648;delete n.raanaGarrisonInfirmaryModeV1648;}
            }else if(d===codes.medic){
                if(!m){n.dayblock=0;clear(n);}else{
                    delete n.raanaGarrisonYardTeacherV1646;delete n.raanaGarrisonYardStudentV1646;}
            }else if(t||s||m)clear(n);
        });
    };
    setup.raanaGarrisonReleaseJobV1682=function(n){
        if(!n||typeof n!=='object')return false;
        var d=Number(n.dayblock);
        if(d!==812&&d!==813&&d!==814)return false;
        clear(n);n.dayblock=0;return true;
    };
    var yardC=setup.raanaGarrisonYardCandidatesV1646;
    setup.raanaGarrisonYardCandidatesV1646=function(role,group){
        setup.raanaGarrisonNormalizeJobsV1682();
        return yardC(role,group).filter(function(e){
            var n=byIndex(e.i);return valid(n)&&Number(n.dayblock)===0;
        });
    };
    var yardA=setup.raanaGarrisonYardAssignV1646;
    setup.raanaGarrisonYardAssignV1646=function(role,group,index){
        if(role!=='teacher'&&role!=='student')return false;
        var n=byIndex(index),code=codes[role];
        if(!valid(n)||Number(n.dayblock)!==0)return false;
        if(!setup.raanaGarrisonYardCandidatesV1646(role,group).some(function(e){return e.i===Number(index);}))return false;
        if(!yardA(role,group,Number(index)))return false;
        n.dayblock=code;return true;
    };
    var yardU=setup.raanaGarrisonYardUnassignV1646;
    setup.raanaGarrisonYardUnassignV1646=function(role,group,index){
        var n=byIndex(index),code=codes[role];
        var ok=yardU(role,group,index);
        if(ok&&n&&Number(n.dayblock)===code)n.dayblock=0;
        return ok;
    };
    var yardR=setup.raanaGarrisonYardReleaseV1646;
    setup.raanaGarrisonYardReleaseV1646=function(id){
        var n=byIndex(Number(id)-1),d=n&&Number(n.dayblock);
        var r=yardR(id);if(n&&(d===812||d===813))n.dayblock=0;
        return r;
    };
    var medC=setup.raanaGarrisonInfirmaryCandidatesV1648;
    setup.raanaGarrisonInfirmaryCandidatesV1648=function(){
        setup.raanaGarrisonNormalizeJobsV1682();
        return medC().filter(function(e){var n=byIndex(e.id-1);
            return valid(n)&&Number(n.dayblock)===0;});
    };
    var medA=setup.raanaGarrisonInfirmaryAssignV1648;
    setup.raanaGarrisonInfirmaryAssignV1648=function(id){
        var n=byIndex(Number(id)-1);
        if(!valid(n)||Number(n.dayblock)!==0)return false;
        if(!setup.raanaGarrisonInfirmaryCandidatesV1648().some(function(e){return e.id===Number(id);}))return false;
        if(!medA(id))return false;
        n.dayblock=codes.medic;return true;
    };
    var medU=setup.raanaGarrisonInfirmaryUnassignV1648;
    setup.raanaGarrisonInfirmaryUnassignV1648=function(id){
        var n=byIndex(Number(id)-1),ok=medU(id);
        if(ok&&n&&Number(n.dayblock)===codes.medic)n.dayblock=0;
        return ok;
    };
    var medR=setup.raanaGarrisonInfirmaryReleaseV1648;
    setup.raanaGarrisonInfirmaryReleaseV1648=function(id){
        var n=byIndex(Number(id)-1),d=n&&Number(n.dayblock);
        var r=medR(id);if(n&&d===codes.medic)n.dayblock=0;
        return r;
    };
})();

/* HOUSE WARS TITAN REPORT LIFECYCLE V16.87 */
(function () {
    "use strict";
    function isTitan(event) {return !!(event && event.neighborRaid === true);}
    function day(value) {
        var n = Number(value);
        return Number.isFinite(n) ? Math.floor(n) : null;
    }
    /* Re-entrant; safe for opening the same report multiple times in one day.
       Queue entries not related to Urban Titans are never removed. */
    setup.raanaTitanReportLifecycleV1687 = function () {
        var V = State.variables;
        if (!V || !V.raanaMaster || typeof V.raanaMaster !== 'object') return false;
        var M = V.raanaMaster;
        var N = V.raanaNeighbor;
        var currentDay = day(V.days);
        var bossWon = !!(N && (N.houseUnlocked === true || N.bossFinalizedV1670 === true));
        var active = M.globalEventActive;
        var removed = false;
        if (Array.isArray(M.globalEventQueue) && bossWon) {
            var before = M.globalEventQueue.length;
            M.globalEventQueue = M.globalEventQueue.filter(function(ev){return !isTitan(ev);});
            removed = removed || M.globalEventQueue.length !== before;
        }
        if (isTitan(active)) {
            var shownDay = day(active.raanaDisplayedDayV1687);
            var createdDay = day(active.createdDay);
            if (createdDay === null) createdDay = day(active.day);
            /* The currently active event was already prepared for display;
               old legacy saves do not carry the new seen-day marker.  Reports
               that have not been opened remain in globalEventQueue. */
            var displayedOrCreatedDay = shownDay !== null ? shownDay : createdDay;
            var expired = displayedOrCreatedDay !== null && currentDay !== null &&
                currentDay > displayedOrCreatedDay;
            if (bossWon || expired) {
                var previousRoll = setup.raanaGlobalEventAdvance();
                if (Number(V.pollroll) === -903) {
                    V.pollroll = Number.isFinite(Number(previousRoll)) && previousRoll !== null
                        ? Number(previousRoll) : 199;
                }
                removed = true;
            }
        }
        return removed;
    };
    setup.raanaTitanReportMarkDisplayedV1687 = function () {
        var V = State.variables, M = V && V.raanaMaster;
        if (!M || !isTitan(M.globalEventActive)) return false;
        M.globalEventActive.raanaDisplayedDayV1687 = Math.floor(Number(V.days) || 0);
        return true;
    };
    if (typeof setup.raanaNeighborClearOccupationRaidsV1609 === 'function' &&
        setup.raanaNeighborClearOccupationRaidsV1609._raanaTitanReportLifecycleV1687 !== true) {
        var originalClear = setup.raanaNeighborClearOccupationRaidsV1609;
        var wrappedClear = function () {
            var result = originalClear.apply(this, arguments);
            var N = State.variables && State.variables.raanaNeighbor;
            if (N && (N.houseUnlocked === true || N.bossFinalizedV1670 === true)) {
                setup.raanaTitanReportLifecycleV1687();
            }
            return result;
        };
        wrappedClear._raanaTitanReportLifecycleV1687 = true;
        setup.raanaNeighborClearOccupationRaidsV1609 = wrappedClear;
    }
})();

/* RAANA LARA AVA EXACT NATIVE FILES V16.90 */
setup.raanaLaraAvAFilesV1690 = Object.freeze({'analnormal.jpg':true,'analnormal2.jpg':true,'analwild.jpg':true,'assready.jpg':true,'barmaid.jpg':true,'bath.jpg':true,'bath_blow.jpg':true,'bath_blowcum.jpg':true,'bondanaldildo1.jpg':true,'bondanaldildo2.jpg':true,'bondpussydildo1.jpg':true,'bondrack.jpg':true,'combat.png':true,'cummouth.jpg':true,'dine.jpg':true,'doggywild.jpg':true,'duraplate.png':true,'gym.jpg':true,'home1.jpg':true,'inspect000.png':true,'inspect010.png':true,'inspect011.png':true,'inspect100.png':true,'inspect110.png':true,'inspect111.png':true,'inspect121.png':true,'inter_belt.png':true,'inter_formal.png':true,'inter_hakusan.png':true,'inter_harness.png':true,'inter_harness2.png':true,'inter_harnessb.png':true,'inter_holiday.png':true,'inter_lake.png':true,'inter_maid.png':true,'inter_naked.png':true,'inter_string.png':true,'inter_string2.png':true,'inter_undies.png':true,'leather.png':true,'normaldancing.jpg':true,'normalstudy.jpg':true,'padded.png':true,'plugged.png':true,'prost.jpg':true,'prost2.jpg':true,'rackdeep.jpg':true,'rackneutral.png':true,'refuse.jpg':true,'riding.jpg':true,'riding2.jpg':true,'stealth.png':true,'weave.png':true});
setup.raanaLaraAvAPicV1690 = function (vanillaRoot, filename, npc) {
    if (npc && npc.raanaFirstTitan === true &&
            Object.prototype.hasOwnProperty.call(setup.raanaLaraAvAFilesV1690, filename)) {
        return 'Mods/HouseWars/AvA/' + filename;
    }
    return vanillaRoot + filename;
};

/* RAANA LARA PORTRAITS AND CAPTIVE BUSINESS V16.91 */
/* A valid transparent 1-pixel GIF is intentional: Lara never borrows another NPC's photo. */
setup.raanaLaraBlankV1691 = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACAUwAOw==';
/* Replace the V16.90 fallback only for Lara. Other characters keep the original path. */
setup.raanaLaraAvAPicV1690 = function (vanillaRoot, filename, npc) {
    if (npc && npc.raanaFirstTitan === true) {
        if (Object.prototype.hasOwnProperty.call(setup.raanaLaraAvAFilesV1690, filename)) {
            return 'Mods/HouseWars/AvA/' + filename;
        }
        return setup.raanaLaraBlankV1691;
    }
    return vanillaRoot + filename;
};
/* CallPic portrait uses an actual Lara image, not nonexistent edu_good or borrowed AV. */
setup.raanaLaraPortraitV1691 = function (vanillaUrl, npc) {
    if (npc && npc.raanaFirstTitan === true) {
        return 'Mods/HouseWars/AvA/inter_formal.png';
    }
    return vanillaUrl;
};
/* Only identity-bearing NPCs. No numeric AV matching and no changed NPC properties. */
setup.raanaLaraOwnerV1691 = function (npclist, girlid, girlname) {
    if (!npclist) return null;
    var found = null;
    Object.keys(npclist).forEach(function (key) {
        var n = npclist[key];
        if (!n || n.raanaFirstTitan !== true || n.girlid !== girlid ||
                n.girlname !== girlname) return;
        found = n;
    });
    return found;
};
setup.raanaLaraFavoriteV1691 = function (npclist, callid, girlid) {
    if (!npclist) return null;
    var n = npclist['av' + callid];
    if (n && n.raanaFirstTitan === true && n.girlid === girlid) return n;
    return null;
};

/* RAANA LARA PORTRAITS FORMATION WARDROBE V16.93 */
/* RAANA LARA RUNTIME ASSETS V16.94 */
/* RAANA LARA GENERIC ARMOR ROUTING V16.95 */
(function(){
    var root='Mods/HouseWars/AvA/', blank='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg==';
    var pool=[], fallback=Object.create(null), probes=Object.create(null), scanning=false;
    var genericAttempts=new WeakMap();
    var isName=function(n){return typeof n==='string'&&/^[A-Za-z0-9_][A-Za-z0-9_.-]*\.(png|jpg|jpeg|webp)$/i.test(n);};
    var isOutfit=function(n){return typeof n==='string'&&/^outfit_[0-9]{3}\.png$/.test(n);};
    var rear=function(n){return (/\.png$/i.test(n||''))?n.replace(/\.png$/,'_r.png'):'';};
    setup.raanaLaraBlankV1691=blank;
    setup.raanaLaraOutfitPoolV1693=pool;
    var url=function(n,alt){if(!isName(n))return blank;fallback[n]=alt||blank;return root+n;};
    setup.raanaLaraTroopV16102=function(original,actnpc){
        var n=(State.variables.npc||{})['av'+(Number(actnpc)+1)];
        if(!n||n.raanaFirstTitan!==true)return original;
        return url('troop.png',url('edu_goodsmall.png'));
    };
    var safeGeneric=function(path){return typeof path==='string'&&/(?:^|\/)AvGen\/[A-Za-z0-9_]+\.(?:png|jpg)$/i.test(path)||typeof path==='string'&&/(?:^|\/)(?:Interiors\/house[23]d|Home\/bar1)\.jpg$/i.test(path);};
    /* RAANA LARA SCENE ASSETS V16.119 */
    setup.raanaLaraScenePicV16119=function(n,alt){
        var p=State.variables.imgpath||'Pics/';
        var allowed={ 'home2.jpg':['Interiors/house2d.jpg','Interiors/house3d.jpg'],
            'sleep1.jpg':['AvGen/sleep1.jpg'], 'wcaf.jpg':['AvGen/wcaf.jpg'],
            'barmaid.jpg':['Home/bar1.jpg'], 'barmaid2.jpg':['Home/bar1.jpg'] };
        if(!Object.prototype.hasOwnProperty.call(allowed,n)||allowed[n].indexOf(alt)<0)return blank;
        return url(n,p+alt);
    };

    setup.raanaLaraAvAPicV1690=function(vanillaRoot,filename,npc){
        var original=vanillaRoot+filename;
        if(!npc||npc.raanaFirstTitan!==true)return original;
        return url(filename,safeGeneric(original)?original:blank);
    };
    setup.raanaLaraPortraitV1691=function(original,npc){
        if(!npc||npc.raanaFirstTitan!==true)return original;
        return url(/edu_goodsmall\.png$/.test(original)?'edu_goodsmall.png':'edu_good.png');
    };
    var generic=function(n,body){
        var p=State.variables.imgpath||'Pics/';
        if(n==='hulc.png')return (State.variables.state===0?'C:/Telsior/Pics/':'Pics/')+'AvGen/hulc'+(Number(body)||1)+'.png';
        if(n==='wega.png')return p+'AvGen/wegafem.png';
        return blank;
    };
    setup.raanaLaraGenericArmorV1695=function(n,body,npc,age,original){
        if(!npc||npc.raanaFirstTitan!==true||!(Number(age)>=18)||['wega.png','hulc.png'].indexOf(n)<0)return original;
        return url(n,safeGeneric(original)?original:generic(n,body));
    };
    /* RAANA LARA FLOOR CRAWLER PREVIEW V16.128 */
    setup.raanaLaraFloorCrawlerPicV16128=function(npc){
        if(!npc||npc.raanaFirstTitan!==true||Number(npc.title)!==5)return '';
        var sore=['pussywear','oralwear','analwear','nipplewear'].some(function(k){return Number(npc[k])>=3;});
        return sore?'floorcr1.png':'floorcr.png';
    };
    setup.raanaLaraWardrobeLockedV16128=function(base){
        return /^(?:floorcr\.png|floorcr1\.png)$/i.test(base||'');
    };
    setup.raanaLaraWardrobeBaseV1693=function(show,wear,armor,npc){
        var crawler=setup.raanaLaraFloorCrawlerPicV16128(npc);
        if(crawler)return crawler;
        if(show===1){
            if(['leather','padded','hleather','combat','weave','duraplate','stealth','aet','hulc','wega'].indexOf(armor)<0)return '';
            return armor+'.png';
        }
        if(show!==0||['casual','eden','formal','formal2','crouch','unique','unique2','riding','maid','undies','string','lake','templin','reveal','holiday','lace','preg','harness','harness2','hakusan'].indexOf(wear)<0)return '';
        return 'inter_'+(wear==='lace'?'string2':wear)+'.png';
    };
    var chosen=function(base){if(setup.raanaLaraWardrobeLockedV16128(base))return base;var n=State.variables.raanaLaraOutfitV1693;return isOutfit(n)?n:base;};
    var probe=function(n,callback){
        if(!isName(n)){callback(false);return;}
        var entry=probes[n];
        if(entry){if(entry.done)callback(entry.ok);else entry.callbacks.push(callback);return;}
        entry=probes[n]={done:false,ok:false,callbacks:[callback]};
        var image=new Image();
        function finish(ok){entry.done=true;entry.ok=ok;var c=entry.callbacks;entry.callbacks=[];c.forEach(function(f){f(ok);});}
        image.onload=function(){finish(image.naturalWidth>0);};image.onerror=function(){finish(false);};image.src=root+n;
    };
    setup.raanaLaraHasRearV1693=function(base){var e=probes[rear(chosen(base))];return !!(e&&e.done&&e.ok);};
    setup.raanaLaraWardrobeUrlV1693=function(base,body){
        var n=chosen(base), r=rear(n), baseUrl=url(base,generic(base,body));
        var front=n===base?baseUrl:url(n,baseUrl);
        if(State.variables.raanaLaraRearV1693===n&&setup.raanaLaraHasRearV1693(base))return url(r,front);
        return front;
    };
    var current=function(){return $('.passage').last();};
    var refresh=function(){
        var p=current(), span=p.find('.raana-lara-preview-v1693').first();
        if(!span.length)return;
        var base=span.attr('data-base'), n=chosen(base);
        p.find('.raana-lara-random-v1694').toggle(pool.length>0 && !setup.raanaLaraWardrobeLockedV16128(base));
        p.find('.raana-lara-turn-v1693').toggle(setup.raanaLaraHasRearV1693(base));
        var rearName=rear(n);
        if(rearName && !setup.raanaLaraHasRearV1693(base))probe(rearName,function(ok){
            var q=current(), s=q.find('.raana-lara-preview-v1693').first();
            if(s.length&&chosen(s.attr('data-base'))===n){q.find('.raana-lara-turn-v1693').toggle(ok);
                if(ok&&State.variables.raanaLaraRearV1693===n)s.find('img').attr('src',setup.raanaLaraWardrobeUrlV1693(s.attr('data-base'),s.attr('data-body')));}
        });
    };
    var discover=function(){
        if(scanning)return;scanning=true;
        var next=1;
        function worker(){if(next>50)return;var n='outfit_'+('000'+next++).slice(-3)+'.png';
            probe(n,function(ok){if(ok){pool.push(n);pool.sort();refresh();}setTimeout(worker,0);});}
        for(var i=0;i<12;i++)worker();
    };
    setup.raanaLaraChangeV1693=function(base,action){
        var v=State.variables,n=chosen(base),p=current(),span=p.find('.raana-lara-preview-v1693').first();
        if(action==='previous'||action==='next'){
            var choices=pool.slice().sort(),i=choices.indexOf(n);
            if(choices.length){i=i<0?(action==='next'?0:choices.length-1):(i+(action==='next'?1:-1)+choices.length)%choices.length;v.raanaLaraOutfitV1693=choices[i];v.raanaLaraRearV1693='';}
        }else if(action==='reset'){v.raanaLaraOutfitV1693='';v.raanaLaraRearV1693='';}
        else if(action==='turn'&&setup.raanaLaraHasRearV1693(base)){v.raanaLaraRearV1693=v.raanaLaraRearV1693===n?'':n;}
        span.find('img').attr('src',setup.raanaLaraWardrobeUrlV1693(base,span.attr('data-body')));refresh();
    };
    function handleMissing(img){
        if(!img||img.tagName!=='IMG')return;
        var src=img.getAttribute('src')||'', pos=src.indexOf(root);
        if(pos<0){if(genericAttempts.get(img)===src){genericAttempts.delete(img);img.src=blank;}return;}
        var n=src.slice(pos+root.length);if(!isName(n))return;
        var alt=fallback[n]||blank;
        if(alt===src||alt===root+n)alt=blank;
        if(isOutfit(n)){
            var i=pool.indexOf(n);if(i>=0)pool.splice(i,1);
            if(State.variables.raanaLaraOutfitV1693===n){State.variables.raanaLaraOutfitV1693='';State.variables.raanaLaraRearV1693='';}
        }
        if(/_r\.png$/.test(n)){probes[n]={done:true,ok:false,callbacks:[]};if(State.variables.raanaLaraRearV1693===n.replace(/_r\.png$/,'.png'))State.variables.raanaLaraRearV1693='';}
        if(safeGeneric(alt))genericAttempts.set(img,alt);
        else genericAttempts.delete(img);
        img.src=alt;refresh();
    }
    document.addEventListener('error',function(e){handleMissing(e.target);},true);
    $(document).on(':passagedisplay.raanaLara1694',function(){
        var p=current();p.find('img').each(function(){if(this.complete&&!this.naturalWidth)handleMissing(this);});
        refresh();if(p.find('.raana-lara-random-v1694').length)discover();
    });
})();

/* RAANA LARA PERSONAL QUEST FOUNDATION V16.96 */
(function () {
    'use strict';
    /* RAANA LARA QUEST ARTWORK V16.115 */
var art = ["zlaraquest_01_choice_success.png", "zlaraquest_02_choice_fail.png", "zlaraquest_03_barricade_corridor.png", "zlaraquest_04_empty_room.png", "zlaraquest_05_inner_room.png", "zlaraquest_06_vault_room.png", "zlaraquest_07_small_chest.png", "zlaraquest_08_ishir_valley_spot.png", "zlaraquest_09_real_treasure.png", "zlaraquest_10_final_deal.png", "zlaraquest_11_final_farewell.png", "zlaraquest_12_game_over.png"];
    setup.raanaLaraQuestArtV1696 = art.map(function (n) { return n === null ? null : 'Mods/HouseWars/titan/' + n; });
    function eligible(n) { return !!n && n.raanaFirstTitan === true && Number(n.state) >= 1; }
    function state(n, fresh) {
        if (!eligible(n)) return null;
        if (!n.raanaLaraQuestV1696) {
            // NewSkills initializes killed to zero when a captive enters the Household.
            // Existing Lara saves use that verified lifetime counter; new captures store its current value.
            n.raanaLaraQuestV1696 = { stage: 'waiting', killBase: fresh ? (Number(n.killed) || 0) : 0, hintDay: null, path: '', view: 'proposal' };
        }
        return n.raanaLaraQuestV1696;
    }
    function lara() {
        var npcs = State.variables.npc || {};
        var keys = Object.keys(npcs);
        for (var i=0;i<keys.length;i++) if (eligible(npcs[keys[i]])) return npcs[keys[i]];
        return null;
    }
    setup.raanaLaraQuestInitV1696 = function(n) { return state(n, true); };
    setup.raanaLaraQuestDailyV1696 = function(n) {
        var q = state(n, false);
        if (q && q.stage === 'waiting' && (Number(n.killed) || 0) - q.killBase >= 50) {
            q.stage = 'hint_pending';
        }
    };
    setup.raanaLaraQuestHintV1696 = function() {
        var n=lara(), q=n && n.raanaLaraQuestV1696;
        return !!q && (q.stage === 'hint_pending' || (q.stage === 'hinted' && q.hintDay === State.variables.days));
    };
    setup.raanaLaraQuestShowHintV1696 = function() {
        var n=lara(), q=n && n.raanaLaraQuestV1696;
        if (q && q.stage === 'hint_pending') { q.stage='hinted'; q.hintDay=State.variables.days; }
    };
    setup.raanaLaraQuestVictoryV1696 = function() {
        var v=State.variables;
        if (v.action !== 99 || (v.combat !== 120 && v.combat !== 121)) return false;
        var n=lara(), q=n && n.raanaLaraQuestV1696;
        if (!q || ['hinted','offered'].indexOf(q.stage) < 0 || n.actnpc == null) return false;
        for (var i=1;i<=4;i++) {
            if (v['cslot'+i] != null && v['cslot'+i] >= 0 && v['cs'+i+'_actnpc'] === n.actnpc) {
                if (q.stage === 'hinted') { q.stage='offered'; q.view='proposal'; }
                q.offerBattle=v.mybattles; return true;
            }
        }
        return false;
    };
    setup.raanaLaraQuestViewV1696 = function() {
        var n=lara(), q=n && n.raanaLaraQuestV1696;
        return q && q.offerBattle === State.variables.mybattles && (q.stage === 'offered' || q.stage === 'selected') ? q.view : '';
    };
    setup.raanaLaraQuestChooseV1696 = function(choice) {
        var v=State.variables, n=lara(), q=n && n.raanaLaraQuestV1696;
        if (!q || q.stage !== 'offered') return false;
        if (choice === 'counter' && q.view === 'proposal') { q.view='counter'; return true; }
        if (choice === 'retry' && /_fail$/.test(q.view)) { q.view='counter'; return true; }
        if (choice === 'free' && q.view !== 'proposal') return false;
        if (choice !== 'free' && q.view !== 'counter') return false;
        if (['love','willpower','dominant','mercenary','neutral','free'].indexOf(choice) < 0) return false;
        if ((choice === 'love' && !(Number(n.masterlove) >= 40)) ||
            (choice === 'willpower' && !(Number(v.masterwill) >= Number(n.willpower))) ||
            (choice === 'dominant' && !(Number(v.masterstrength) >= Number(n.str)))) {
            q.view=choice+'_fail'; return false;
        }
        q.path=choice; q.stage='selected'; q.view=choice;
        // WIP boundary: no status, fear, cap, reward or permanent effect mutations here.
        return true;
    };
    // Art is optional during development. Missing files never block a scene or the installer.
    document.addEventListener('error', function(e) {
        var img=e.target;
        if (img && img.tagName === 'IMG' && img.classList.contains('raana-lara-quest-art-v1696')) img.style.display='none';
    }, true);
})();

/* RAANA LARA EXPEDITION V16.97 */
(function(){
    function quest(){
        var v=State.variables, list=v.npc||{};
        for(var k of Object.keys(list)){
            var n=list[k],q=n&&n.raanaLaraQuestV1696;
            if(n&&n.raanaFirstTitan===true&&Number(n.state)>=1&&q&&q.path&&q.stage==='selected'){
                if(!q.expedition) q.expedition={step:0,wall:null,codes:[null,null],entry:'',names:{}};
                return q;
            }
        }
        return null;
    }
    setup.raanaLaraExpeditionV1697=quest;
    setup.raanaLaraExpeditionFollowerV1697=function(){
        var list=State.variables.npc||{};
        return Object.keys(list).some(function(k){var n=list[k];return n&&n.raanaFirstTitan===true&&Number(n.state)>=1&&Number(n.dayblock)===999;});
    };
    setup.raanaLaraExpeditionStepV1697=function(){var q=quest();return q?q.expedition.step:-1;};
    setup.raanaLaraExpeditionAdvanceV1697=function(from,to){var q=quest();if(!q||q.expedition.step!==from)return false;q.expedition.step=to;return true;};
    setup.raanaLaraExpeditionCombatV1697=function(){
        var q=quest(),v=State.variables;if(!q)return;
        var e=q.expedition,step={92:0,93:1,94:3}[v.combat];
        if(step===undefined||e.step!==step)return;
        if(v.action===99)e.step=step+1;
        else if(v.combat===92&&v.action===100&&Number.isFinite(Number(v.enemy6_health)))e.wall=Math.max(0,Number(v.enemy6_health));
    };
    setup.raanaLaraExpeditionWallV1697=function(){var q=quest(),v=State.variables;if(!q)return 1000;var e=q.expedition;if(e.wall===null)e.wall=(v.days>=400||v.diff>=3)?1300:1000;return e.wall;};
    setup.raanaLaraExpeditionCodeV1697=function(which){var q=quest();if(!q)return null;var e=q.expedition;if(!e.codes[which])e.codes[which]=Array.from({length:4},function(){return Math.floor(Math.random()*10);});return e.codes[which];};
    setup.raanaLaraExpeditionKeyV1697=function(which,key){
        var q=quest();if(!q||q.expedition.step!==(which===0?2:5))return '';
        var e=q.expedition;
        if(key===-2){e.entry='';return 'exit';}
        if(key===99){var ok=e.entry===setup.raanaLaraExpeditionCodeV1697(which).join('');e.entry='';if(ok){e.step++;return 'open';}return 'wrong';}
        if(key>=0&&key<=9&&e.entry.length<4)e.entry+=String(key);
        return '';
    };
    setup.raanaLaraExpeditionChestV1697=function(){var q=quest(),v=State.variables;if(!q||q.expedition.step!==4)return false;v.gold=(Number(v.gold)||0)+105;q.expedition.step=5;return true;};
})();

/* RAANA LARA TREASURE V16.98 */
(function(){
    var books=[
        {title:'The Art of Physical Perfection', stats:['masterstrength','masterdex','masterstamina'],labels:['Strength','Dexterity','Stamina']},
        {title:'The Anatomy of Obedience', stats:['bondskill','manipulate','whipskill'],labels:['Bondage','Manipulate','Flagellation']},
        {title:'Beyond the Veil', stats:['occult','survival','masterstealth'],labels:['Occult','Survival','Stealth']}
    ];
    setup.raanaLaraBooksV1698=books;
    function inventory(){return State.variables.raanaLaraBooksV1698;}
    setup.raanaLaraTreasureNpcV1698=function(){
        return Object.values(State.variables.npc||{}).find(function(n){return n&&n.raanaFirstTitan===true&&Number(n.state)>=1&&n.raanaLaraQuestV1696&&n.raanaLaraQuestV1696.stage==='selected';})||null;
    };
    setup.raanaLaraTreasureClaimV1698=function(){
        var v=State.variables,q=setup.raanaLaraExpeditionV1697();
        if(!q||q.expedition.step!==6||inventory())return false;
        v.raanaLaraBooksV1698=books.map(function(){return {progress:0,bonus:null};});
        q.expedition.step=7;return true;
    };
    setup.raanaLaraTreasureFinishV1698=function(){
        var n=setup.raanaLaraTreasureNpcV1698(),q=n&&n.raanaLaraQuestV1696;
        if(!q||!q.expedition||q.expedition.step!==7||!inventory())return false;
        q.stage='completed';q.expedition.step=8;State.variables.raanaLaraJournalDoneV16102=true;
        if(q.path==='neutral'||q.path==='mercenary')n.status=3;
        if(q.path==='willpower'||q.path==='dominant'){n.status=2;q.statusFixedV16106=true;}
        if(q.path==='mercenary')n.salarynow=150;
        if(setup.raanaLaraClampV1699)setup.raanaLaraClampV1699(n);
        return true;
    };
    setup.raanaLaraBookReadV1698=function(i,coffee){
        var v=State.variables,inv=inventory(),b=inv&&inv[i],def=books[i];
        if(!b||!def||b.progress>=100||Number(v.trained)>=2)return false;
        var keys=def.stats;if(keys.some(function(k){return !Number.isFinite(Number(v[k]));}))return false;
        b.progress=Math.min(100,b.progress+(Number(v.masterint)>=70?10:7)+(coffee?3:0));
        v.trained=(Number(v.trained)||0)+1;
        if(b.progress===100){
            b.bonus=keys.map(function(k){var gain=3+Math.floor(Math.random()*5);v[k]=Number(v[k])+gain;return gain;});
            v.missiontake=true;
        }
        return true;
    };
})();

/* RAANA LARA PATH MECHANICS V16.99 */
(function(){
    'use strict';
    function valid(n){return n && n.raanaFirstTitan===true && Number(n.state)>=1;}
    function find(){
        var v=State.variables, ns=v.npc||{}, k=v.raanaLaraSlotV1699;
        if(valid(ns[k]))return ns[k];
        k=Object.keys(ns).find(function(i){return valid(ns[i]);});
        if(k!==undefined){v.raanaLaraSlotV1699=k;return ns[k];}
        return null;
    }
    function path(n){var q=n&&n.raanaLaraQuestV1696;return valid(n)&&q&&q.stage==='completed'?q.path:'';}
    function pending(n){return valid(n)&&!path(n);}
    function merc(n){return path(n)==='mercenary';}
    function resolvePath106(n){
        if(!valid(n))return;
        var q=n.raanaLaraQuestV1696,p=path(n);
        if(!q||!p)return;
        // Migrate only the old, erroneously promoted versions of these two paths.
        if(!q.statusFixedV16106 && (p==='willpower'||p==='dominant')){
            if(Number(n.status)===3)n.status=2;
            q.statusFixedV16106=true;
        }
        if((p==='willpower'||p==='dominant')&&Number(n.likesadist)>=100){
            q.path='neutral';q.resolvedCorruptionV16106=true;
        }
    }
    function clamp(n){
        if(!valid(n))return;
        if(Number(n.traitaggro)<25)n.traitaggro=25;
        n.traitvanilla=0;
        if(Number(n.traitpure)>=75)n.traitpure=0;
        resolvePath106(n);
        var p=path(n),q=n.raanaLaraQuestV1696;
        if(!p||p==='willpower'||p==='dominant')n.masterlove=Math.min(40,Number(n.masterlove)||0);
        if((!p||['love','neutral','mercenary'].includes(p))&&!(q&&q.resolvedCorruptionV16106))n.willpower=Math.max(40,Number(n.willpower)||0);
        if(merc(n))n.salary=150;
        if((p==='mercenary'||(p==='neutral'&&!(q&&q.resolvedCorruptionV16106)))&&Number(n.status)===2)n.status=3;
    }
    setup.raanaLaraPendingV1699=pending;
    setup.raanaLaraMercV1699=merc;
    setup.raanaLaraCannotDemoteV1699=function(n){var p=path(n),q=n&&n.raanaLaraQuestV1696;return p==='mercenary'||(p==='neutral'&&!(q&&q.resolvedCorruptionV16106));};
    setup.raanaLaraClampV1699=clamp;
    setup.raanaLaraGameOverCheckV1699=function(){
        var v=State.variables,n=find();
        if(v.raanaLaraGameOverV1699)return true;
        if(!n)return false;
        resolvePath106(n);
        var p=path(n),q=n.raanaLaraQuestV1696;
        if(q&&q.resolvedCorruptionV16106)return false;
        var reason=(p==='willpower'&&Number(n.willpower)<=20)?'willpower':(p==='dominant'&&Number(n.afraid)>=3)?'dominant':(Number(n.afraid)>=25&&Number(n.masterlove)<80&&(p==='willpower'||p==='dominant'||Number(n.status)!==10))?'fear':'';
        if(reason){v.raanaLaraGameOverV1699=reason;return true;}
        return false;
    };
    setup.raanaLaraDailyEffectsV1699=function(n){
        if(!valid(n))return;
        var q=n.raanaLaraQuestV1696,p=path(n),day=State.variables.days;
        if(!q||!p||q.effectsDay===day){clamp(n);return;}
        q.effectsDay=day;
        if(p==='love')n.masterlove=Math.min(130,(Number(n.masterlove)||0)+2);
        if(p==='mercenary'){
            var job=Number(n.dayblock)||0;
            // Vanilla combat assignments and House Wars Commander/Training Yard trainee.
            if(![16,17,25,31,811,813,999].includes(job)&&!(job===6&&Number(n.program)===4)){
                n.masterlove=(Number(n.masterlove)||0)-1;
                if(job!==0){n.melee=(Number(n.melee)||0)-1;n.dex=(Number(n.dex)||0)-1;}
            }
        }
        clamp(n);
    };
    setup.raanaLaraMeleeBonusV1699=function(slot){
        var v=State.variables, n=find();
        return merc(n)&&Number(v['cs'+slot+'_actnpc'])===Number(n.actnpc)&&v['cslot'+slot]!=null&&Number(v['cslot'+slot])>=0?5:0;
    };
    // Passage boundaries, not polling. Protect caps on ordinary navigation and saves.
    $(document).on(':passagestart.raanaLaraV1699 :passageend.raanaLaraV1699',function(){clamp(find());});
    $(document).on(':passageend.raanaLaraGameOverV1699',function(){
        if(State.variables.raanaLaraGameOverV1699&&State.passage!=='RaanaLaraGameOverV1699')setTimeout(function(){if(State.variables.raanaLaraGameOverV1699&&State.passage!=='RaanaLaraGameOverV1699')Engine.play('RaanaLaraGameOverV1699');},0);
    });
})();

/* RAANA LARA PLAYTEST UI V16.102 */
setup.raanaLaraNegotiatingV16102=function(){
    var v=State.variables;
    if(v.combat!==120&&v.combat!==121)return false;
    var n=Object.values(v.npc||{}).find(function(n){return n&&n.raanaFirstTitan===true&&Number(n.state)>=1;});
    var q=n&&n.raanaLaraQuestV1696;
    return !!(q&&q.stage==='offered'&&q.offerBattle===v.mybattles);
};
setup.raanaLaraJournalV16102=function(){
    var v=State.variables,n=Object.values(v.npc||{}).find(function(n){return n&&n.raanaFirstTitan===true&&Number(n.state)>=1;});
    var q=n&&n.raanaLaraQuestV1696;
    if(v.raanaLaraJournalDoneV16102||(q&&q.stage==='completed'))return '';
    if(!q)return '';
    if(q.stage==='hinted')return 'Hunt a Charuck with Lara in Blackfang Valley.';
    if(q.stage==='offered')return 'Speak to Lara about her proposition.';
    if(q.stage!=='selected')return '';
    var step=q.expedition?q.expedition.step:0;
    if(step===0)return "Find the former Urban Titans' headquarters in South Redhaven.";
    if(step<=4)return 'Recover the key hidden inside the vault.';
    if(step===5)return "Locate Lara's hidden treasure in Ishir Valley.";
    if(step===6)return 'Open the hidden chest and recover the treasure.';
    if(step===7)return 'Speak to Lara.';
    return '';
};

/* RAANA LARA BEHAVIOURAL VIEW V16.109 */
setup.raanaEffectiveCorruptionV16109=function(n,value){
    return setup.raanaLaraPendingV1699(n) ? 0 : value;
};

/* RAANA SOCIAL EVENT ROLL ENGINE V16.111 */
(function () {
    "use strict";
    // Generic, nonsexual social proposals. No state or NPC mutation.
    // A positive margin models receptiveness to a proposal, not consent to intimacy.
    function number(x, fallback) { return typeof x === "number" && Number.isFinite(x) ? x : fallback; }
    function dice(v) {
        function r(max) { return Math.floor(Math.random()*max)+1; }
        var n;
        if (v.dice === 2) n=r(50)+r(50);
        else if (v.dice === 3) n=r(20)+r(20)+r(20)+r(20)+r(20);
        else n=r(100);
        if ((v.dice === 2 || v.dice === 3) && (n===69 || n===55)) n=1;
        if (v.diff === 1) n=Math.max(1,n-15);
        return n;
    }
    setup.RaanaEventRollEngine = function (npc) {
        var v=State.variables;
        if (!npc || number(npc.age,0)<18 || !Number.isFinite(v.mastercharm) || !Number.isFinite(v.masterbeauty)) {
            return {success:false, margin:null, roll:null, reason:"invalid adult NPC or MC state"};
        }
        var roll=dice(v), margin=v.mastercharm-roll;
        var beauty=v.masterbeauty;
        if(v.mcwear==="suit") beauty+=2;
        if(v.mcwear==="ironcape") beauty+=1;
        beauty+=({necklace3:2,necklace4:2,necklace5:3,herald:1}[v.mcjew] || 0);
        function mod(value, low, high) {
            low.forEach(function(p){if(value<=p[0])margin+=p[1];});
            high.forEach(function(p){if(value>=p[0])margin+=p[1];});
        }
        mod(beauty,[[10,-15],[20,-10],[40,-10]],[[70,5],[90,15],[100,15],[120,25]]);
        mod(number(v.manipulate,0),[],[[50,5],[65,10],[80,10]]);
        var fear=number(npc.afraid,0), scare=number(npc.scarefactor,0), will=number(npc.willpower,0);
        mod(scare,[],[[1,-15],[2,-15],[3,-15],[6,-15],[10,-10]]);
        if(scare>=10 && will>=60)margin-=15;
        if(fear>=5)margin-=15;
        if(fear>=50)margin-=25;
        if(number(v.mctraitat,0)>=75 && Math.floor(Math.random()*100)+1<=20)margin+=60;
        mod(number(npc.masterlove,0),[[9,-20],[19,-15],[29,-5],[39,-10],[49,-10]],[[50,5],[60,10],[70,10],[75,25],[90,15],[110,30]]);
        if(npc.status===5 && number(npc.masterlove,0)<=74 && number(npc.respect,0)<=49)margin-=30;
        if(number(npc.traitsu,0)>=75){
            mod(beauty,[[30,-40],[50,-10]],[[80,20],[100,40]]);
            if(number(v.mctraitugly,0)>=100)margin-=20;
        }
        if(npc.traitrel===12){
            var physical=[v.masterstrength,v.masterdex,v.masterstamina,v.masterbeauty];
            if(physical.some(function(x){return number(x,0)<=39;}))margin-=20;
            if(physical.every(function(x){return number(x,0)>=80;}))margin+=20;
        }
        mod(number(npc.hate,0),[],[[5,-10],[15,-10],[50,-10]]);
        if(v.plimp && v.plimp[3]===2){
            if(number(npc.traittrad,0)>=75)margin-=40;
            if(number(npc.traittech,100)<=49)margin-=20;
        }
        if(number(v.mcsynth,0)>=20 && number(npc.traittech,100)<=50)margin-=Math.floor(v.mcsynth/2);
        if(number(v.masterstrength,0)>=80)margin+=10;
        if(will>=60 && number(npc.masterlove,0)<=49)margin-=15;
        mod(number(npc.happiness,50),[[29,-10]],[[80,10],[100,10]]);
        if(number(npc.kind,0)>=50)margin+=5;
        if(number(npc.stress,0)>=8)margin-=20;
        if(number(v.masterage,30)<=24)margin+=5;
        if(number(v.masterage,30)>=46)margin-=5;
        mod(number(v.masterfilth,100),[[19,-15],[9,-15]],[]);
        if(npc.status!==5 && npc.ostatus!==5)margin+=number(npc.respect,0);
        else if(number(npc.respect,0)>=30)margin+=10;
        if(number(npc.respect,0)>=8)margin+=6;
        mod(number(v.masterwill,0),[],[[60,10],[80,10]]);
        if(v.goodstart===true)margin+=2;
        var faith=v.mcrel && v.mcrel.faith, rel=npc.traitrel, devotion=number(v.mcrel && v.mcrel.devotion,0);
        if(faith===2 && (rel===5 || rel===6))margin-=20;
        if(faith===4 && rel===5)margin-=20;
        if([5,6,8].indexOf(faith)>=0 && (rel===2 || rel===3))margin-=15;
        if(faith===8 && [0,1,6].indexOf(rel)>=0)margin-=20;
        if([4,5,6].indexOf(faith)>=0 && faith===rel)mod(devotion,[],[[25,5],[50,5],[100,15]]);
        return {success:margin>=1,margin:margin,roll:roll};
    };
}());

/* RAANA COMPACT NPC REPORT SNAPSHOT V16.125 */
(function () {
    'use strict';
    var fields = ["health", "tempstamina", "masterlove", "respect", "afraid", "scarefactor", "hate", "happiness", "likesadist", "lesbian", "aca", "tech", "admin", "med", "discipline", "domestic", "acro", "ranged", "melee", "dancing", "per", "singing", "occult", "garden", "survival", "pussyxp", "analxp", "oralxp", "deepxp", "kissingxp", "str", "dex", "maxstamina", "int", "willpower", "kind", "charisma", "aw", "warfame", "prest", "prostscore", "girlid", "actnpc", "state"];
    var allowed = new Set(fields);
    function plain(o) {
        return o !== null && typeof o === 'object' &&
            (Object.getPrototypeOf(o) === Object.prototype || Object.getPrototypeOf(o) === null);
    }
    function project(row) {
        if (!plain(row)) return clone(row);
        var result = Object.create(Object.getPrototypeOf(row));
        for (var i = 0; i < fields.length; ++i) {
            var key = fields[i];
            if (Object.prototype.propertyIsEnumerable.call(row, key)) result[key] = clone(row[key]);
        }
        return result;
    }
    setup.raanaReportSnapshotV16125 = function (npc) {
        if (!plain(npc)) return clone(npc);
        var result = Object.create(Object.getPrototypeOf(npc));
        Object.keys(npc).forEach(function (slot) { result[slot] = project(npc[slot]); });
        return result;
    };
    setup.raanaCompactReportSnapshotV16125 = function (v) {
        if (!v || !plain(v.npc_am) || !plain(v.npc) || v.npc_am === v.npc) return;
        // Vanilla temporarily assigns a live NPC to the comparison slot after
        // a new acquisition. Do not break that reference before State.create
        // clones the state. A later passage can compact the detached copy.
        var live = new Set(Object.keys(v.npc).map(function (slot) { return v.npc[slot]; }));
        Object.keys(v.npc_am).forEach(function (slot) {
            var row = v.npc_am[slot];
            if (!plain(row) || live.has(row)) return;
            if (Object.keys(row).some(function (key) { return !allowed.has(key); })) {
                v.npc_am[slot] = project(row);
            }
        });
    };
    // Runs before normal history creation. On a load/noHistory render, the
    // active copy is migrated without modifying the save file or history API.
    $(document).on(':passageinit.raanaReportSnapshotV16125', function () {
        setup.raanaCompactReportSnapshotV16125(State.variables);
    });
})();

/* RAANA LARA PURCHASE AND BATH V16.130 */
(function(){
    'use strict';
    function eligible(n){return !!(n&&n.raanaFirstTitan===true&&n.state===1&&Number(n.age)>=18&&n.raanaLaraQuestV1696&&n.raanaLaraQuestV1696.stage==='completed');}
    function record(n){return n.raanaPurchaseV16130||(n.raanaPurchaseV16130={unlocked:false,refusals:0,offerDay:null,stat:''});}
    function source(n){if(!eligible(n))return '';return Number(n.likesadist)>=90?'likesadist':Number(n.masterlove)>=90?'masterlove':'';}
    function lara(v){return Object.values(v.npc||{}).find(eligible)||null;}
    setup.raanaLaraPurchaseNewDayV16130=function(v){
        var n=lara(v);if(!n)return false;
        var r=record(n),day=Number(v.days);
        if(!Number.isFinite(day)||r.unlocked||r.refusals>=3||r.offerDay===day||r.stat)return false;
        var stat=source(n);
        r.offerDay=day;r.stat=stat;
        return !!stat;
    };
    setup.raanaLaraPurchasePendingV16130=function(v){
        var n=lara(v),r=n&&n.raanaPurchaseV16130;
        return !!(r&&!r.unlocked&&r.refusals<3&&r.offerDay!==null&&['likesadist','masterlove'].indexOf(r.stat)>=0);
    };
    setup.raanaLaraPurchaseResolveV16130=function(v,accept){
        if(!setup.raanaLaraPurchasePendingV16130(v))return '';
        var n=lara(v),r=n.raanaPurchaseV16130,stat=r.stat;
        if(accept){if(!Number.isFinite(Number(v.cash))||Number(v.cash)<1000)return '';v.cash-=1000;r.unlocked=true;r.stat='';return 'paid';}
        n[stat]=Math.max(-100,Number(n[stat])-10);r.refusals+=1;r.stat='';
        return stat;
    };
    setup.raanaLaraBathInvitationV16130=function(v,n){
        return !!(eligible(n)&&n.raanaPurchaseV16130&&n.raanaPurchaseV16130.unlocked===true&&Number(n.arousal)>=10&&v.mch&&v.mch.bathroom&&Number(v.mch.bathroom.level)>=2&&n.refuseshower!==true&&v.nsfw===undefined&&v.cens===undefined&&v.npc&&v.npc[v.c_npc]===n);
    };
    setup.raanaLaraBathContextV16130=function(v){
        var n=v.npc&&v.npc[v.c_npc];
        return !!(eligible(n)&&n.raanaPurchaseV16130&&n.raanaPurchaseV16130.unlocked===true&&v.raanaLaraBathInviteKeyV16130===v.c_npc&&v.action===4&&v.action10===false&&v.refuseshower===false&&v.gonnashower===true&&v.dids===2&&Number(v.bathroom)>=3&&v.nsfw===undefined&&v.cens===undefined);
    };
})();

/* RAANA LARA PURCHASE BOX STYLE V16.131 */

/* RAANA UNIQUE NPC STAR V16.136 */
setup.raanaUniqueNpcV16136 = function(n, origin, legacy) {
    if (!n || typeof n !== 'object') return false;
    if (n.raanaFirstTitan === true || n.raanaVeraKestrel === true ||
        n.raanaMerchantDaughter === true || [373,374,375].includes(n.raanaTitanLieutenant)) return true;
    if (typeof n.raanaUniqueNpcV16136 === 'boolean') return n.raanaUniqueNpcV16136;
    var id = Number(n.girlid), named = false;
    // Source-defined individual templates, not arbitrary avatar ranges.
    var dedicated = (id >= 1 && id <= 56 && id !== 36 && id !== 37) ||
        [201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,217,218,219,
         350,351,352,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370].includes(id);
    if (n.mychild === true) dedicated = false;
    if (origin && origin.child) return false;
    if (origin && !n.mychild) {
        named = [201,204,205,208,209,210,212,215,216,217,218,107,358,362,372].includes(origin.roam) ||
            (origin.roam === 134 && origin.family) ||
            (origin.capture && [17,138,202,203,206,207,211,213,219,331,350,351,352,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,456].includes(origin.captive)) ||
            (origin.capture && ['MASTER RUI','MASTER GAI','MASTER KAKKA','JAMES WHITE','SANDERS','RODERICK','VALKYRIA'].includes(origin.original));
    }
    var bg = Number(n.aback4);
    // These backgrounds are assigned only to individual scripted captives in NewRan.
    if (!n.mychild && [-66,-67,-68,-69,-70,-71,-72,-73,-74].includes(bg)) named = true;
    // The Willow Dixon and Mae templates use otherwise generic-numbered portraits.
    if (!n.mychild && ((id === 106 && Number(n.aback) === -21) || (id === 138 && n.mother === 'Hope'))) named = true;
    if (legacy && !n.mychild && !dedicated && !named) {
        // Older saves lack capture/roaming origin for a few named NPCs. Use only
        // the exact scripted first+last combination, with a matching avatar when fixed.
        var key = String(n.girlname || '').trim().toLowerCase() + '|' + String(n.last || '').trim().toLowerCase();
        var fixed = {'anders|lundqvist':318,'andor|coiban':314,'damien|watts':312,
            'sven|johansson':331,'astrid|wredén':107,'julie|wilson':100};
        var genericNames = ['genja|rui','tensi|gai','huio|kakka','lars|holmstrom','maldor|hemmel'];
        if (Object.prototype.hasOwnProperty.call(fixed,key) && fixed[key] === id) named = true;
        else if (id >= 300 && id <= 349 && genericNames.includes(key)) named = true;
    }
    return !!(dedicated || named);
};
setup.raanaUniqueNpcRememberV16136 = function(n, origin) {
    if (!n || typeof n !== 'object') return false;
    if (origin) delete n.raanaUniqueNpcV16136; // new occupant, never inherit the old slot marker
    if (typeof n.raanaUniqueNpcV16136 !== 'boolean') {
        n.raanaUniqueNpcV16136 = setup.raanaUniqueNpcV16136(n, origin, !origin);
    }
    return setup.raanaUniqueNpcV16136(n, null, false);
};

/* RAANA ANCESTRY ARCHIVE V16.137 */
(function () {
    'use strict';
    var field = 'raanaAncestryRecordV16137';
    function archive() {
        var v = State.variables;
        if (!v.raanaAncestryV16137) v.raanaAncestryV16137 = {serial:0, records:{}};
        var a = v.raanaAncestryV16137;
        if(!a.appearanceV16171)a.appearanceV16171={};
        if(!a.lineageV16171)a.lineageV16171={};
        if(!a.nonFounderV16171)a.nonFounderV16171={};
        delete a.appearanceV16171.MC;
        a.records.MC = [([v.pcFirstName,v.pcLastName].filter(Boolean).join(' ') || 'MC'),null,null];
        return a;
    }
    function clean(x) {
        if (typeof x !== 'string') return '';
        x = x.trim();
        return /^(unknown|none|n\/a|-)$/i.test(x) ? '' : x;
    }
    function full(n) { return [clean(n.girlname),clean(n.last)].filter(Boolean).join(' ') || 'Unknown'; }
    function active() {
        var v = State.variables, table = v.npc || {};
        return Array.from(new Set(Object.values(v.slot || {}).map(function(s){return table['av'+s];}).filter(Boolean)));
    }
    function fresh(a, name) {
        var id = 'A'+(++a.serial);
        a.records[id] = [name || 'Unknown',null,null];
        return id;
    }
    function own(a,n,born) {
        var id = n[field];
        if (!id || !Object.prototype.hasOwnProperty.call(a.records,id) || id === 'MC') {
            id = fresh(a,full(n)); n[field] = id;
        }
        a.records[id][0] = full(n);
        if(typeof n.raanaLineageId==='string'&&/^L\d+$/.test(n.raanaLineageId))a.lineageV16171[n.raanaLineageId]=id;
        if(born===true||setup.raanaAppearanceDescendantV16171(n)){
            a.nonFounderV16171[id]=true;
            delete a.appearanceV16171[id];
        }else if(!Object.prototype.hasOwnProperty.call(a.nonFounderV16171,id)&&!a.appearanceV16171[id]){
            var ref=setup.raanaAppearanceFounderV16171(n);
            if(ref)a.appearanceV16171[id]=ref;
        }
        return id;
    }
    function unique(rows,predicate) {
        var found = rows.filter(predicate);
        return found.length === 1 ? found[0] : null;
    }
    function refOf(n,i) {
        var refs = Array.isArray(n.raanaParents) ? n.raanaParents : [];
        return refs[i] || (i===1 ? n.raanaFatherRef : null) || null;
    }
    function parent(a,n,i,rows,visiting) {
        var ref = refOf(n,i), name = clean(i===0 ? n.mother : n.father);
        var v = State.variables;
        if (ref === 'MC' || (!ref && i===1 && name && (name==='MC' || name===v.pcFirstName || name===a.records.MC[0]))) return 'MC';
        var found = null;
        if (ref && /^L\d+$/.test(ref)) found = unique(rows,function(p){return p!==n && p.raanaLineageId===ref;});
        else if (!ref && name) found = unique(rows,function(p){return p!==n && (p.girlname===name || full(p)===name);});
        if (found && !visiting.has(found)) return record(a,found,rows,visiting);
        if(ref&&/^L\d+$/.test(ref)&&a.records[a.lineageV16171[ref]])return a.lineageV16171[ref];
        // Historical names are retained without guessing that two names identify one person.
        return name ? fresh(a,name) : null;
    }
    function record(a,n,rows,visiting) {
        var id = own(a,n), r = a.records[id];
        if (visiting.has(n)) return id;
        visiting.add(n);
        if (!r[1]) r[1] = parent(a,n,0,rows,visiting);
        if (!r[2]) r[2] = parent(a,n,1,rows,visiting);
        visiting.delete(n);
        return id;
    }
    function migrate(a,rows) {
        var v = State.variables;
        if (v.raanaAncestryMigratedV16137) return;
        rows.filter(function(n){return n.mychild===true || Array.isArray(n.raanaParents);}).forEach(function(n){record(a,n,rows,new Set());});
        // Already occupied Nursery slots can be recovered when their child joins the Household.
        v.raanaAncestryMigratedV16137 = true;
    }
    function context() {
        var a=archive(), rows=active(); migrate(a,rows);
        // Populate exact live IDs once for older archives; never guess missing historical artwork.
        if(!State.variables.raanaAppearanceArchiveMigratedV16171){
            rows.forEach(function(n){if(n[field]||setup.raanaAppearanceFounderV16171(n))record(a,n,rows,new Set());});
            State.variables.raanaAppearanceArchiveMigratedV16171=true;
        }
        // Repair live descendants misclassified by an earlier WIP. Never infer
        // the birth origin of a departed historical NPC from a name alone.
        if(!State.variables.raanaAppearanceFounderMigrationV16171R6){
            rows.forEach(function(n){if(setup.raanaAppearanceDescendantV16171(n))record(a,n,rows,new Set());});
            State.variables.raanaAppearanceFounderMigrationV16171R6=true;
        }
        return [a,rows];
    }
    setup.raanaAncestryBirthV16137 = function(baby,mother,geneticsEnabled) {
        var c=context(), a=c[0], rows=c[1];
        var m=record(a,mother,rows,new Set());
        var f=geneticsEnabled ? parent(a,baby,1,rows,new Set([mother])) : "MC";
        baby.raanaAncestryBirthV16137=[m,f];
        setup.raanaAppearanceBirthV16171(baby,a,[m,f]);
    };
    setup.raanaAncestryMaterializeV16137 = function(n,baby) {
        var c=context(),a=c[0],rows=c[1],id=own(a,n,true),r=a.records[id];
        var links=Array.isArray(baby.raanaAncestryBirthV16137) ? baby.raanaAncestryBirthV16137 : [];
        r[1]=links.length===2 ? links[0] : parent(a,baby,0,rows,new Set([n]));
        r[2]=links.length===2 ? links[1] : parent(a,baby,1,rows,new Set([n]));
        setup.raanaAppearanceMaterializeV16171(n,baby);
        delete baby.raanaAncestryBirthV16137;
    };
    setup.raanaAncestryArchiveBeforeRemovalV16137 = function(n) {
        var c=context(),a=c[0],rows=c[1];
        if (n && (n[field] || setup.raanaAppearanceDescendantV16171(n) || Array.isArray(n.raanaParents) || setup.raanaAppearanceFounderV16171(n))) record(a,n,rows,new Set());
    };
    setup.raanaAncestryFatherV16137 = function(n) {
        var c=context(),a=c[0];
        if (!n[field] && !n.mychild && !Array.isArray(n.raanaParents) && !clean(n.father)) return 'Unknown';
        var r=a.records[record(a,n,c[1],new Set())];
        return r[2] && a.records[r[2]] ? a.records[r[2]][0] : 'Unknown';
    };
    setup.raanaAncestryOpenV16137 = function(n) {
        var c=context(),a=c[0],id=record(a,n,c[1],new Set());
        function el(tag,cls,txt) { var e=document.createElement(tag); if(cls)e.className=cls; if(txt)e.textContent=txt; return e; }
        var panel=el('div','raana-ancestry-scroll-v16137');
        // A compact branching list avoids exponential empty branches. Repeated
        // ancestors remain identifiable without duplicating entire subtrees.
        var seen=new Set();
        function node(key,role,root) {
            var li=el('li',root?'raana-ancestry-root-v16137':'');
            var r=key && a.records[key];
            li.appendChild(el('span','raana-ancestry-name-v16137',(role?role+': ':'')+(r?r[0]:'Unknown')));
            if (!r || seen.has(key)) return li;
            seen.add(key);
            if (root || r[1] || r[2]) {
                var ul=el('ul'); ul.appendChild(node(r[1],'Mother',false)); ul.appendChild(node(r[2],'Father',false)); li.appendChild(ul);
            }
            return li;
        }
        var tree=el('ul','raana-ancestry-tree-v16137');tree.appendChild(node(id,'',true));panel.appendChild(tree);
        Dialog.setup('Family Tree'); Dialog.append(panel); Dialog.open();
    };
}());

/* RAANA NPC CONCEPTION EVENT V16.141 */
setup.raanaNpcConceptionChanceV16141 = function(mother) {
    if (!mother || mother.lube === true || !(Number(mother.pregnant) <= 0)) return 0;
    var age = Number(mother.age), fertility = Number(mother.fertility);
    if (!Number.isFinite(age) || age < 18 || age >= 50 || !Number.isFinite(fertility)) return 0;
    var base = 10 + 10 - Math.max(0, Math.floor(age) - 30);
    return Math.max(0, Math.min(100, base * fertility / 50));
};

/* RAANA EXPANDABLE NURSERY V16.143 */
setup.raanaNurseryPagesV16143 = function () {
    var slots = State.variables.nursery || {};
    var max = Object.keys(slots).reduce(function (n,k) {
        var m = /^slot([1-9]\d*)$/.exec(k);
        return m ? Math.max(n, Number(m[1])) : n;
    }, 18);
    return Math.ceil(max / 9);
};
setup.raanaNurseryExpandV16143 = function () {
    var v = State.variables;
    if (!setup.raanaModuleEnabledV16146("nursery") || !v.nursery || !(Number(v.cash) >= 100000)) return false;
    var pages = setup.raanaNurseryPagesV16143();
    for (var i = pages*9+1; i <= (pages+1)*9; ++i) {
        if (Object.prototype.hasOwnProperty.call(v.nursery,'slot'+i)) return false;
    }
    for (var i = pages*9+1; i <= (pages+1)*9; ++i) {
        v.nursery['slot'+i] = {state:0,name:'Child',sex:0,smart:50,phys:50,beauty:50,nimble:50,dis:0,mother:'Girl',father:'Someone',age:0};
    }
    v.cash -= 100000;
    v.nursepage = pages+1;
    return true;
};
setup.raanaNurseryClearV16143 = function (i) {
    var v=State.variables, k='slot'+Number(i);
    if (Number.isInteger(Number(i)) && Number(i)>0 && v.nursery && Object.prototype.hasOwnProperty.call(v.nursery,k)) v.nursery[k].state=0;
};

/* RAANA DYNASTY REGISTRY V16.143 */
(function () {
    'use strict';
    var defs = Object.create(null), field = 'raanaDynastyV16143';
    setup.raanaRegisterDynastyV16143 = function(id,def) {
        if (typeof id !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(id) || defs[id] || !def ||
            typeof def.founder !== 'function' || !Number.isFinite(def.chance) || def.chance<0 || def.chance>100 ||
            typeof def.name !== 'string' || typeof def.description !== 'string') return false;
        defs[id]={name:def.name,description:def.description,founder:def.founder,chance:def.chance};
        return true;
    };
    function carriers(n) {
        if (!n) return {};
        var out = {};
        Object.keys(defs).forEach(function(id){
            var value=n[field] && n[field][id];
            if (value===1 || value===2) out[id]=value;
            else if (n.mychild!==true && defs[id].founder(n)===true) out[id]=1;
        });
        return out;
    }
    setup.raanaDynastyCarriersV16143 = carriers;
    setup.raanaDynastyHasV16143 = function(n,id) { return setup.raanaModuleEnabledV16146("dynasty") && carriers(n)[id]===2; };
    setup.raanaDynastyTraitListV16143 = function(n) {
        if (!setup.raanaModuleEnabledV16146("dynasty")) return [];
        var c=carriers(n);
        return Object.keys(c).map(function(id){return {id:id,name:defs[id].name,description:defs[id].description,active:c[id]===2};});
    };
    setup.raanaDynastyInheritV16143 = function(mother,father) {
        if (!setup.raanaModuleEnabledV16146("dynasty")) return {};
        var m=carriers(mother),f=carriers(father), result={};
        Object.keys(defs).forEach(function(id){
            if ((m[id]||f[id]) && Math.random()*100<defs[id].chance) result[id]=2;
        });
        return result;
    };
    setup.raanaDynastyBirthV16143 = function(baby,mother,father) {
        baby[field]=setup.raanaDynastyInheritV16143(mother,father);
    };
    setup.raanaDynastyMaterializeV16143 = function(n,baby) {
        n[field]=Object.assign({},baby[field]||{});
        delete baby[field];
    };
    var oldSnapshot=setup.raanaSnapshotParentV14;
    setup.raanaSnapshotParentV14 = function(n) {
        var snap=oldSnapshot(n);
        if (snap && n) snap[field]=carriers(n);
        return snap;
    };
}());

/* RAANA HOUSE HEIR V16.143 */
(function(){
    'use strict';
    var TITLE=901, jobs=[0,16,17,25,703,704,811,812,813,999];
    function num(x){return Number.isFinite(Number(x))?Number(x):0;}
    function active(n){return n&&num(n.state)>=1;}
    function roster(){return Object.values(State.variables.npc||{}).filter(active);}
    setup.raanaHeirIsV16143=function(n){return active(n)&&num(n.title)===TITLE;};
    setup.raanaHeirGetV16143=function(){return setup.raanaModuleEnabledV16146("heir") ? roster().find(setup.raanaHeirIsV16143)||null : null;};
    setup.raanaHeirMilitaryV16143=function(job){return Number.isFinite(Number(job))&&jobs.includes(Number(job));};
    setup.raanaHeirCanJobV16143=function(n,job){return !setup.raanaHeirIsV16143(n)||Number(job)===99||setup.raanaHeirMilitaryV16143(job);};
    setup.raanaHeirReasonV16143=function(n){
        if(!setup.raanaModuleEnabledV16146("heir"))return "Heir module disabled.";
        var v=State.variables;
        if(!active(n)||!(n.raanaHouseBornV16143===true||n.mychild===true))return 'Requires a child of your Household.';
        if(num(n.age)<18)return 'Requires age 18.';
        if(num(n.warfame)<200||num(n.prest)<35)return 'Requires 200 Fame and 35 Prestige.';
        if(num(n.status)===10)return 'Cannot be married to you.';
        if(num(n.title)!==0||(v.firstwife!==undefined&&v.firstwife===n.actnpc)||(v.bedslave!==undefined&&v.bedslave===n.actnpc))return 'Requires no other title.';
        if(setup.raanaHeirGetV16143())return 'Your House already has an heir.';
        if(!setup.raanaHeirMilitaryV16143(n.dayblock))return 'Requires a military occupation or Unemployed status.';
        return '';
    };
    setup.raanaHeirChanceV16143=function(n){
        if(!n)return 0;
        var p=1;
        [['int','tech'],['admin','aca'],['discipline','willpower'],['beauty','charisma']].forEach(function(pair){
            var a=num(n[pair[0]]),b=num(n[pair[1]]);
            if(a>=100&&b>=100)p++;else if(a<50||b<50)p--;
        });
        return Math.max(0,Math.min(5,p));
    };
    setup.raanaHeirIncomeV16143=function(base,n){
        if(!setup.raanaModuleEnabledV16146("heir"))return 0;
        n=n||setup.raanaHeirGetV16143();base=num(base);
        if(!n||base<50)return 0;
        var s=(num(n.int)+num(n.discipline)+num(n.admin)+num(n.traitwork))/4;
        if(num(n.status)<=2)s-=5;
        if(num(n.traitrel)===8&&num(n.devotion)>=60)s+=10;
        s=Math.round(s);
        if(s<=19)return -15;
        return Math.round(base*(s>=120?.35:s>=95?.30:s>=80?.20:s>=60?.10:s>=40?.04:s>=25?.03:0));
    };
    setup.raanaHeirDailyV16143=function(){
        var v=State.variables, day=num(v.days);
        if(v.raanaHeirDayV16143===day)return;
        v.raanaHeirDayV16143=day;
        var n=setup.raanaHeirGetV16143();if(!n)return;
        n.happiness=Math.min(100,num(n.happiness)+1);
        n.masterlove=Math.min(130,num(n.masterlove)+1);
        if(!v.raanaHeirEventV16143&&Math.random()*100<setup.raanaHeirChanceV16143(n)){
            v.raanaHeirEventV16143={day:day,name:[n.girlname,n.last].filter(Boolean).join(' '),open:false};
        }
    };
    setup.raanaHeirFactionsV16143=function(){
        var L=setup.raanaEnsureLoyalty()||{};
        return Object.keys(L).filter(function(k){return k!=='republic'&&setup.raanaMasterMeta(k)&&setup.raanaMasterFaction(k);}).map(function(k){return {key:k,name:setup.raanaMasterMeta(k).name};});
    };
    setup.raanaHeirStandingCeilingV16143=function(f,cap){return Math.max(cap,num(f&&f.raanaHeirStandingCeilingV16143));};
    setup.raanaHeirResolveV16143=function(key){
        var v=State.variables,e=v.raanaHeirEventV16143;
        if(!e||e.open!==true||!setup.raanaHeirFactionsV16143().some(function(f){return f.key===key;}))return false;
        var f=setup.raanaMasterFaction(key),L=setup.raanaEnsureLoyalty();
        f.standing=num(f.standing)+1;
        var ordinary=key==='carozza'?70:150;
        if(f.standing>ordinary)f.raanaHeirStandingCeilingV16143=Math.max(num(f.raanaHeirStandingCeilingV16143),f.standing);
        L[key]=num(L[key])+5;
        if(L[key]>200){
            if(!v.raanaHeirLoyaltyCeilingV16143)v.raanaHeirLoyaltyCeilingV16143={};
            v.raanaHeirLoyaltyCeilingV16143[key]=Math.max(num(v.raanaHeirLoyaltyCeilingV16143[key]),L[key]);
        }
        if(typeof setup.raanaEnsureMaster==='function'){
            var M=setup.raanaEnsureMaster();
            if(M&&M.owned&&M.owned[key]===true&&M.loyaltyFloor)M.loyaltyFloor[key]=Math.max(num(M.loyaltyFloor[key]),L[key]);
        }
        delete v.raanaHeirEventV16143;return true;
    };
    // Direct medical assignments have their own engine (not MasterChange).
    var oldMed=setup.raanaGarrisonInfirmaryAssignV1648;
    if(typeof oldMed==='function')setup.raanaGarrisonInfirmaryAssignV1648=function(id){
        var n=(State.variables.npc||{})['av'+Number(id)];
        return setup.raanaHeirCanJobV16143(n,814)?oldMed.apply(this,arguments):false;
    };
    var oldMedList=setup.raanaGarrisonInfirmaryCandidatesV1648;
    if(typeof oldMedList==='function')setup.raanaGarrisonInfirmaryCandidatesV1648=function(){
        var t=State.variables.npc||{};return oldMedList.apply(this,arguments).filter(function(e){return setup.raanaHeirCanJobV16143(t['av'+Number(e.id)],814);});
    };
}());

/* RAANA MODULAR OPTIONS PHASE 1 V16.146 */
(function(){
 'use strict';
 var keys=['inherited_appearance','genealogy','nursery','heir','house_rules','npc_generation','scavenger','npc_pregnancy','child_development','dynasty','sendoff','classroom','npc_titles','custom_trading','captive_dispatch','street_criminal','zapin','wealth_raids','house_donations','house_politics','faction_income','declare_master','standing_caps','faction_loyalty','npc_combat','social_events','unique_indicator','quick_save','npc_reports'];
 function own(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
 setup.raanaModuleEnsureV16146=function(){
  var v=State.variables,m=v.raanaModulesV16146;
  // These six systems were always active in V16.145. Preserve legacy saves.
  if(!m||typeof m!=='object'||Array.isArray(m))m=v.raanaModulesV16146={};
  keys.forEach(function(k){if(!own(m,k))m[k]=k==='inherited_appearance'?false:['npc_pregnancy','child_development','dynasty','sendoff'].indexOf(k)!==-1?setup.raanaExpandedEnabledV1677('children'):true;});return m;
 };
 setup.raanaModuleEnabledV16146=function(k){return keys.indexOf(k)!==-1&&setup.raanaModuleEnsureV16146()[k]===true;};
 function heirs(){return Object.values(State.variables.npc||{}).filter(function(n){return n&&Number(n.state)>=1&&Number(n.title)===901;});}
 function developmentTracks(){
  var tracks=[];
  Object.values(State.variables.npc||{}).forEach(function(n){
   if(!n||Number(n.state)<1||n.mychild!==true||Number(n.age)>=18)return;
   var t=n.raanaChildSpecTrack||{};
   ['melee','ranged'].forEach(function(k){if(t[k]&&t[k].resolved!==true&&t[k].continuous===true)tracks.push([t[k],'continuous']);});
   if(n.raanaNitoTrack&&n.raanaNitoRollResolved!==true&&n.raanaNitoTrack.continuousBlade===true)tracks.push([n.raanaNitoTrack,'continuousBlade']);
  });return tracks;
 }
 setup.raanaModuleOffBlockV16146=function(k){if(k==='faction_loyalty'){var reason=setup.raanaLoyaltyOffBlockV16160();if(reason)return reason;}if(k==='declare_master'&&setup.raanaEnsureMaster().pendingMaster)return 'Resolve the scheduled faction takeover before disabling Declare Master.';return k==='heir'&&State.variables.raanaHeirEventV16143!=null?'Resolve the pending Heir event before disabling this module.':'';};
 setup.raanaModuleOffWarningV16146=function(k){
  if(k==='street_criminal')return setup.raanaStreetOffWarningV16152();
  if(k==='classroom')return setup.raanaClassroomOffWarningV16151();
  if(k==='npc_titles'&&setup.raanaManniesV16151().length)return 'Existing Manny titles will be permanently revoked. Nanny, Heir and previously earned benefits remain.';
  if(k==='sendoff'&&setup.raanaModuleEnabledV16146(k))return setup.raanaSendoffOffWarningV16149();
  if(k==='heir'&&heirs().length)return 'The current Heir title will be revoked and ongoing benefits will stop. Previous diplomatic rewards and earned stats remain. Re-enabling does not restore the title.';
  if(k==='child_development'&&developmentTracks().length)return 'Disabling will break ongoing weapon continuity, including Nitōjutsu blade continuity. Earned traits and recorded training/combat counts remain. Missed birthday rolls are not restored.';
  return '';
 };
 setup.raanaModuleSetV16146=function(k,on,confirmed){
  if(keys.indexOf(k)===-1||typeof on!=='boolean')return false;
  var m=setup.raanaModuleEnsureV16146();
  if(!on){
   if(setup.raanaModuleOffBlockV16146(k))return false;
   if(setup.raanaModuleOffWarningV16146(k)&&confirmed!==true)return false;
   if(k==='standing_caps'&&m[k]===true)setup.raanaStandingProtectExistingV16159();
   if(k==='street_criminal'&&m[k]===true)setup.raanaStreetResetV16152();
   if(k==='classroom'&&m[k]===true)setup.raanaClassroomResetV16151();
   if(k==='npc_titles'&&m[k]===true)setup.raanaManniesV16151().forEach(function(n){n.title=0;});
   if(k==='sendoff'&&m[k]===true)setup.raanaSendoffResetV16149();
   if(k==='heir')heirs().forEach(function(n){n.title=0;});
   if(k==='child_development')developmentTracks().forEach(function(t){t[0][t[1]]=false;});
  }
  m[k]=on;return true;
 };
 setup.raanaModuleRequestOffV16146=function(k){
  if(keys.indexOf(k)===-1)return false;
  var block=setup.raanaModuleOffBlockV16146(k),warning=setup.raanaModuleOffWarningV16146(k);
  if(block){Dialog.setup('Module unavailable');Dialog.wiki(block+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;}
  if(warning){
   Dialog.setup(k==='heir'?'Disable Heir?':k==='child_development'?'Disable Child Development?':k==='sendoff'?'Disable Faction Send-off?':'Disable module?');
   Dialog.wiki(warning+'<br><br><<link "Cancel">><<run Dialog.close()>><</link>> &nbsp; <<link "Disable module">><<if setup.raanaModuleSetV16146("'+k+'",false,true)>><<run Dialog.close()>><<goto "OptionsMenu2">><<else>><<run Dialog.close()>><</if>><</link>>');
   Dialog.open();return false;
  }
  if(setup.raanaModuleSetV16146(k,false,false)){Engine.play('OptionsMenu2');return true;}
  return false;
 };
})();

/* RAANA SENDOFF MODULE V16.149 */
(function(){
 'use strict';
 var active=false;
 function num(x){var n=Number(x);return Number.isFinite(n)?n:0;}
 function ledger(){var v=State.variables,l=v.raanaSendoffLedgerV16149;if(!l||typeof l!=='object')l=v.raanaSendoffLedgerV16149={income:0,gains:{},last:{}};return l;}
 function sync(L){
  var l=ledger();if(!L)return;
  Object.keys(L).forEach(function(k){var now=num(L[k]);if(Object.prototype.hasOwnProperty.call(l.last,k)&&now<l.last[k])l.gains[k]=Math.max(0,num(l.gains[k])-(l.last[k]-now));l.last[k]=now;});
 }
 var ensure=setup.raanaEnsureLoyalty;
 setup.raanaEnsureLoyalty=function(){var L=ensure.apply(this,arguments);sync(L);return L;};
 var change=setup.raanaLoyaltyChange;
 setup.raanaLoyaltyChange=function(k,d){
  var L=setup.raanaEnsureLoyalty(),before=num(L&&L[k]);var result=change.apply(this,arguments);L=State.variables.raanaLoyalty;
  var after=num(L&&L[k]);sync(L);if(active&&after>before)ledger().gains[k]=num(ledger().gains[k])+after-before;return result;
 };
 var apply=setup.raanaApplyChildSendoff;
 setup.raanaApplyChildSendoff=function(child,id){
  if(!setup.raanaModuleEnabledV16146('sendoff'))throw new Error('Faction Send-off is disabled.');
  if(active)throw new Error('Nested faction send-off.');
  var before=num(State.variables.osbal);active=true;
  try{var result=apply.apply(this,arguments);ledger().income+=Math.max(0,num(State.variables.osbal)-before);return result;}finally{active=false;}
 };
 setup.raanaSendoffOffWarningV16149=function(){
  var l=ledger();return 'New send-off income ($'+num(l.income)+'/day) and remaining tracked, unprotected Loyalty gains will be permanently removed. Older untracked rewards, Standing, Power and conquered-faction Loyalty protection remain. Departed NPCs will not return. Re-enabling does not restore removed rewards.';
 };
 setup.raanaSendoffResetV16149=function(){
  var v=State.variables,l=ledger();setup.raanaEnsureLoyalty();
  v.osbal=num(v.osbal)-num(l.income);l.income=0;
  Object.keys(l.gains).forEach(function(k){var gain=num(l.gains[k]);if(gain>0)change(k,-gain);});
  l.gains={};sync(v.raanaLoyalty);
 };
})();

/* RAANA GENETICS MODULE V16.150 */
(function(){
 'use strict';
 var fields=['raanaGeneticsVersion','raanaGeneticCaps','raanaGroupDonors','raanaInheritedInitial','raanaInheritedFaith','raanaRawGeneticStrengthV1564','raanaRawGeneticStaminaV1564','raanaInheritedNobilityV1566','raanaInheritanceFinalizedV1564','raanaNobilityInheritanceResolvedV1566'];
 function enabled(){return setup.raanaExpandedEnabledV1677('children');}
 function eligible(n){return !!n&&enabled()&&n.raanaGeneticsLostV16150!==true;}
 setup.raanaGeneticsEligibleV16150=eligible;
 function records(){var v=State.variables;return Object.values(v.npc||{}).filter(function(n){return n&&Number(n.state)>=1&&(n.mychild===true||n.raanaGeneticCaps);}).concat(Object.values(v.nursery||{}).filter(function(n){return n&&Number(n.state)>=1;}));}
 function clear(n){fields.forEach(function(k){delete n[k];});n.raanaGeneticsLostV16150=true;}
 setup.raanaGeneticsResetV16150=function(){
  records().forEach(clear);
  // A conception can outlive its father. Remove only genetic potential from
  // cached father data, never the identity, actual stats or paternity locks.
  Object.values(State.variables.npc||{}).forEach(function(n){if(!n)return;['raanaPregnancyFatherSnapshot','raanaPregnancyFatherLockedSnapshot'].forEach(function(k){var snap=n[k];if(snap&&typeof snap==='object'){delete snap.raanaGeneticCaps;snap.raanaGeneticsLostV16150=true;}});});
 };
 setup.raanaGeneticsBirthV16150=function(n){
  fields.concat(['raanaParents','raanaSkillParent','raanaSkillParentRef','raanaBodyParent','raanaBodyParentRef','raanaSendoffParentSnapshot','raanaSendoffParentSnapshotResolved','raanaStageParentStatsV1564','raanaStageProdigyResolvedV1564','raanaStageProdigyRollV1564','raanaInbredTrait','traitnobi']).forEach(function(k){delete n[k];});
  if(enabled())delete n.raanaGeneticsLostV16150;else n.raanaGeneticsLostV16150=true;
 };
 setup.raanaGeneticsMaterializeV16150=function(n,baby){
  if(!eligible(baby)){clear(n);if(baby.raanaStageParentStatsV1564)n.raanaStageParentStatsV1564=Object.assign({},baby.raanaStageParentStatsV1564);}
 };
 setup.raanaGeneticsOffWarningV16150=function(){return (records().some(function(n){return n.raanaGeneticsLostV16150!==true;})||Object.values(State.variables.npc||{}).some(function(n){return n&&[n.raanaPregnancyFatherSnapshot,n.raanaPregnancyFatherLockedSnapshot].some(function(s){return s&&s.raanaGeneticCaps&&Object.keys(s.raanaGeneticCaps).length>0;});}))?'Disabling Genetics permanently removes inherited training potential and unapplied genetic bonuses from current children, including Nursery children. Existing stats, earned traits, parentage and Stage Prodigy parent records remain. Re-enabling does not regenerate lost potential.':'';};
 var set=setup.raanaExpandedSetV1677;
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(k!=='children')return set.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var m=setup.raanaExpandedEnsureV1677();setup.raanaModuleEnsureV16146();
  if(!on&&m.children===true){if(setup.raanaGeneticsOffWarningV16150()&&confirmed!==true)return false;setup.raanaGeneticsResetV16150();}
  m.children=on;return true;
 };
 setup.raanaGeneticsRequestOffV16150=function(){
  var w=setup.raanaGeneticsOffWarningV16150();
  if(w){Dialog.setup('Disable Genetics?');Dialog.wiki(w+'<br><br><<link "Cancel">><<run Dialog.close()>><</link>> &nbsp; <<link "Disable module">><<if setup.raanaExpandedSetV1677("children",false,true)>><<run Dialog.close()>><<goto "OptionsMenu2">><</if>><</link>>');Dialog.open();return false;}
  if(setup.raanaExpandedSetV1677('children',false,false)){Engine.play('OptionsMenu2');return true;}return false;
 };
 ['raanaEnsureChildGenetics','raanaEnsureGroupedChildGeneticsV1553','raanaEnsureChildNobilityV1566','raanaFinalizeChildInheritanceV1564'].forEach(function(k){var fn=setup[k];setup[k]=function(n){return eligible(n)?fn.apply(this,arguments):n;};});
 var cap=setup.raanaGeneticCap;setup.raanaGeneticCap=function(n,k,v){return eligible(n)?cap.apply(this,arguments):Number(v)||0;};
 var pc=setup.raanaGeneticPotentialCap;setup.raanaGeneticPotentialCap=function(n,k){return eligible(n)?pc.apply(this,arguments):Infinity;};
 var preview=setup.raanaChildInheritancePreview;setup.raanaChildInheritancePreview=function(n){return eligible(n)?preview.apply(this,arguments):{groupsText:'No active inherited potential'};};
 var teacher=setup.raanaClassroomTeacherCapV1564;setup.raanaClassroomTeacherCapV1564=function(n,k,v){return eligible(n)?teacher.apply(this,arguments):Math.max(0,Number(v)||0);};
})();

/* RAANA HOUSEHOLD MODULES V16.151 */
(function(){
 'use strict';
 function npcs(){return Object.values(State.variables.npc||{}).filter(function(n){return n&&Number(n.state)>=1;});}
 function classroomJob(j){return [200,201,701,702].indexOf(Number(j))!==-1;}
 setup.raanaManniesV16151=function(){return npcs().filter(function(n){return Number(n.sex)===1&&Number(n.title)===4;});};
 setup.raanaClassroomOffWarningV16151=function(){
  var v=State.variables,r=v.mch&&v.mch.classroom;
  var invested=r&&(Number(r.level)>0||Number(r.level2)>0||Object.keys(r).some(function(k){return /^furn\d+$/.test(k)&&Number(r[k])>0;}));
  return invested||npcs().some(function(n){return classroomJob(n.dayblock)||classroomJob(n.daybef);})?'The Classroom, its construction and furnishings, and all student/teacher assignments will be permanently removed. Former students and teachers become unemployed; followers keep following but cannot return to these jobs. Earned stats and Garrison training remain. No refund.':'';
 };
 setup.raanaClassroomResetV16151=function(){
  var v=State.variables,r=v.mch&&v.mch.classroom;
  npcs().forEach(function(n){if(classroomJob(n.dayblock)){n.dayblock=0;n.program=0;n.teacher=0;n.maid=false;}if(classroomJob(n.daybef))n.daybef=0;});
  if(r&&Number(r.lessonday)===Number(v.days))v.raanaClassroomLastLessonV16151=Number(v.days);
  if(v.mch)delete v.mch.classroom;
  delete v.classroomAssistNow;delete v.classroomSetupMenu;
  if(Number(v.activeroom)===24){v.activeroom=0;v.action2=0;v.event=0;v.event2=0;v.furnadd=0;}
 };
 var resolve=setup.raanaClassroomResolveDay;
 setup.raanaClassroomResolveDay=function(){
  if(!setup.raanaModuleEnabledV16146('classroom'))return null;
  var v=State.variables;if(v.raanaClassroomLastLessonV16151===Number(v.days))return null;
  return resolve.apply(this,arguments);
 };
})();

/* RAANA ECONOMY MODULES V16.152 */
(function(){
 'use strict';
 function npcs(){return Object.values(State.variables.npc||{}).filter(function(n){return n&&Number(n.state)>=1;});}
 function streetJob(n){return Number(n.dayblock)===706||Number(n.daybef)===706;}
 setup.raanaStreetOffWarningV16152=function(){
  return npcs().some(streetJob)?'All Street Criminal assignments and remembered assignments will be removed. Assigned workers become unemployed. Followers keep following. Unpaid job income is lost; previous Fame, skill gains, crime penalties and completed city effects remain. Re-enabling does not restore jobs.':'';
 };
 setup.raanaStreetResetV16152=function(){
  var v=State.variables;
  npcs().forEach(function(n){
   if(Number(n.dayblock)===706){n.dayblock=0;if(Number(n.busy)===1)n.busy=0;}
   if(Number(n.daybef)===706)n.daybef=0;
   delete n.raanaStreetIncome;
  });
  if(Number(v.workchange)===706)delete v.workchange;
  // Preserve already resolved group rolls and reports; no repeated shift after ON.
  if(Array.isArray(v.jobsettings))v.jobsettings=v.jobsettings.filter(function(x){return !x||x[2]!=='raanaStreetJobs';});
 };
})();

/* RAANA PROPERTY MODULE RESET V16.155 */
(function(){
 'use strict';
 var names={manhunter:'Manhunter Outpost',garrison:'Redhaven Garrison'};
 var jobs={manhunter:[703,704,705],garrison:[811,812,813,814]};
 var fields=['raanaGarrisonYardTeacherV1646','raanaGarrisonYardStudentV1646','raanaGarrisonInfirmaryMedicV1648','raanaGarrisonInfirmaryModeV1648','raanaCommanderCareerV1653'];
 function isProperty(k){return Object.prototype.hasOwnProperty.call(names,k);}
 function npcs(v){return Object.values(v.npc||{}).filter(function(n){return n&&typeof n==='object';});}
 function hasJob(n,k){return jobs[k].indexOf(Number(n.dayblock))>=0||jobs[k].indexOf(Number(n.daybef))>=0;}
 function garrisonData(n){return Object.keys(n||{}).filter(function(k){return /^garrison[A-Z]/.test(k);});}
 function occupied(v,k){var first=k==='manhunter'?129:137,last=k==='manhunter'?136:160;for(var i=first;i<=last;i++){if(v.slot&&Number(v.slot[i])>0)return true;}return false;}
 setup.raanaPropertyOffBlockV16155=function(k){
  if(!isProperty(k))return 'Unknown property.';
  var v=State.variables;
  if(occupied(v,k))return 'You must remove all NPCs from this property before disabling this module.';
  if(k==='manhunter'&&v.raanaMhBridgeActive===true)return 'Finish processing the Outpost captives before disabling this module.';
  if(k==='manhunter'&&(Number(v.wopos)===70||/^(?:Manhunter|TestLotStokke)/.test(String(v.return||''))))return 'Leave the Manhunter Outpost before disabling this module.';
  if(k==='garrison'&&/^RaanaGarrison/.test(String(v.return||'')))return 'Leave the Redhaven Garrison before disabling this module.';
  // The Garrison shares its story state with Urban Titans. Never interrupt a pending story combat.
  if(k==='garrison'&&v.raanaNeighbor&&(v.raanaNeighbor.raidPending===true||v.raanaNeighbor.ambushPending===true||v.raanaNeighbor.assaultActive===true))return 'Resolve the pending Redhaven event before disabling this module.';
  return '';
 };
 setup.raanaPropertyOffWarningV16155=function(k){
  if(!isProperty(k))return '';
  var v=State.variables,m=v.manout||{},n=v.raanaNeighbor||{};
  var assignments=npcs(v).some(function(a){return hasJob(a,k)||(k==='garrison'&&fields.some(function(f){return a[f]!==undefined;}));});
  if(k==='manhunter')return (Number(m.land)>0||Number(m.built)>0||Number(m.takensl)>0||assignments)?'The Outpost, land, upgrades and remaining captives will be permanently removed. Current and remembered Outpost jobs will be cleared. No Household NPC will be deleted. Re-enabling does not restore investments.':'';
  return (n.garrisonRenovated===true||garrisonData(n).some(function(f){return /Built$/.test(f)&&n[f]===true;})||Number(n.garrisonDormLevel)>0||assignments)?'The Garrison, dormitories, facilities, upgrades, medical stock and assignments will be permanently removed. No Household NPC or Urban Titans story progress will be deleted. Re-enabling does not restore investments.':'';
 };
 function reset(k){
  var v=State.variables;
  npcs(v).forEach(function(n){
   if(jobs[k].indexOf(Number(n.dayblock))>=0){n.dayblock=0;if(Number(n.busy)===1)n.busy=0;}
   if(jobs[k].indexOf(Number(n.daybef))>=0)n.daybef=0;
   if(k==='garrison')fields.forEach(function(f){delete n[f];});
   if(k==='manhunter'&&Object.prototype.hasOwnProperty.call(n,'raanaManhunterHomeSleep')){if(Number(n.sleep)===70)n.sleep=n.raanaManhunterHomeSleep;delete n.raanaManhunterHomeSleep;}else if(k==='manhunter'&&Number(n.sleep)===70){n.sleep=0;}
  });
  if(jobs[k].indexOf(Number(v.workchange))>=0)delete v.workchange;
  if(k==='manhunter'){
   // Retain completed day stamps, not investments, to prevent rerolling a day via OFF/ON.
   if(v.manout&&typeof v.manout==='object'){
    var m=v.manout,keep={};['raidday','captureday','trainingday','leadereventday','nurseday','damageday','dormcrawlerday'].forEach(function(f){if(m[f]!==undefined)keep[f]=m[f];});
    v.manout=Object.assign({land:0,built:0,dorm:0,walls:-1,cells:0,leaderroom:0,infirmary:0,leaderevents:1,capturesearch:1,nursetendstim:1,dormfloorcrawlers:0,dormrelations:0,raidday:-1,captureday:-1,trainingday:-1,leadereventday:-1,nurseday:-1,damageday:-1,dormcrawlerday:-1,lastraid:null,lastcapture:null,lasttraining:null,lastleaderevent:null,lastnurse:null,lastdamage:null,lastdormcrawler:null,takensl:0,cellbeds:[0,0,0,0,0,0],dormfurn:{beds:0,sofa:0,luxsofa:0,chair:0,shelf:0},leaderfurn:{bed:0,sofa:0,luxsofa:0,chair:0,shelf:0},taken:{}},keep);
    for(var i=1;i<=6;i++)v.manout.taken['slot'+i]={state:0,bed2:{state:0}};
   }
   if(v.npcpage&&Number(v.npcpage.number)===17)v.npcpage.number=1;
   if(Number(v.activeslot)>=129&&Number(v.activeslot)<=136)v.activeslot=0;
  }else{
   var n=v.raanaNeighbor;
   if(n&&typeof n==='object')garrisonData(n).forEach(function(f){if(!/Last(?:Training|Appointment|Military|Politics|Economy)?DayV\d+$/.test(f))delete n[f];});
   if(v.npcpage&&Number(v.npcpage.number)>=18&&Number(v.npcpage.number)<=20)v.npcpage.number=1;
   if(Number(v.activeslot)>=137&&Number(v.activeslot)<=160)v.activeslot=0;
  }
 }
 var set=setup.raanaExpandedSetV1677;
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(!isProperty(k))return set.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var m=setup.raanaExpandedEnsureV1677();
  if(m[k]===on)return true;
  if(!on){if(setup.raanaPropertyOffBlockV16155(k))return false;if(setup.raanaPropertyOffWarningV16155(k)&&confirmed!==true)return false;reset(k);}
  m[k]=on;return true;
 };
 setup.raanaPropertyRequestOffV16155=function(k){
  if(!isProperty(k))return false;
  var block=setup.raanaPropertyOffBlockV16155(k),warning=setup.raanaPropertyOffWarningV16155(k);
  if(block){Dialog.setup('Module unavailable');Dialog.wiki(block+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;}
  if(warning){Dialog.setup('Disable '+names[k]+'?');Dialog.wiki(warning+'<br><br><<link "Cancel">><<run Dialog.close()>><</link>> &nbsp; <<link "Disable module">><<run Dialog.close()>><<if setup.raanaExpandedSetV1677("'+k+'",false,true)>><<goto "OptionsMenu2">><<else>><<run setup.raanaPropertyRequestOffV16155("'+k+'")>><</if>><</link>>');Dialog.open();return false;}
  if(setup.raanaExpandedSetV1677(k,false,false)){Engine.play('OptionsMenu2');return true;}return false;
 };
 setup.raanaPropertyJobAllowedV16155=function(job){var j=Number(job);return (jobs.manhunter.indexOf(j)<0||setup.raanaExpandedEnabledV1677('manhunter'))&&(jobs.garrison.indexOf(j)<0||setup.raanaExpandedEnabledV1677('garrison'));};
 var available=setup.raanaGarrisonAvailableV1643;
 setup.raanaGarrisonAvailableV1643=function(){return setup.raanaExpandedEnabledV1677('garrison')&&available.apply(this,arguments);};
 var move=setup.raanaManhunterMoveToOutpost;
 setup.raanaManhunterMoveToOutpost=function(){return setup.raanaExpandedEnabledV1677('manhunter')?move.apply(this,arguments):0;};
 var batch=setup.raanaManhunterBeginVanillaBatch;
 setup.raanaManhunterBeginVanillaBatch=function(){return setup.raanaExpandedEnabledV1677('manhunter')?batch.apply(this,arguments):false;};
})();

/* RAANA EXTENDED STANDING MODULE V16.159 */
(function(){
 'use strict';
 var ids=['kymanto','cyker','preacher','ikaanos','moon','his','muslim','red'];
 function num(x){var n=Number(x);return Number.isFinite(n)?n:0;}
 function faction(id){return (State.variables.faction||{})[id];}
 function protect(f){if(f&&num(f.standing)>70)f.raanaStandingProtectedV16159=num(f.standing);}
 setup.raanaStandingProtectExistingV16159=function(){ids.forEach(function(id){var f=faction(id);if(f&&(id!=='ikaanos'||Number(f.state)===1)){delete f.raanaStandingProtectedV16159;protect(f);}});};
 setup.raanaStandingCapV16159=function(f){return Math.max(70,num(f&&f.raanaStandingProtectedV16159),setup.raanaHeirStandingCeilingV16143(f,70));};
 var resolve=setup.raanaHeirResolveV16143;
 setup.raanaHeirResolveV16143=function(key){
  var id={kymanto:'kymanto',cyker:'cyker',preacher:'preacher',whitehaven:'his',caliphate:'muslim'}[key];
  var f=!setup.raanaModuleEnabledV16146('standing_caps')&&id?faction(id):null;
  var ceiling=f?setup.raanaStandingCapV16159(f):0, oldHeir=f?num(f.raanaHeirStandingCeilingV16143):0;
  var ok=resolve.apply(this,arguments);
  if(ok&&f){
   // An unresolved ordinary over-cap gain must not be legitimized by a Heir event.
   f.standing=Math.min(num(f.standing),ceiling+1);
   if(num(f.standing)>150||oldHeir>0)f.raanaHeirStandingCeilingV16143=Math.max(oldHeir,num(f.standing)>150?num(f.standing):0);
   else delete f.raanaHeirStandingCeilingV16143;
   if(num(f.standing)>70)f.raanaStandingProtectedV16159=Math.max(num(f.raanaStandingProtectedV16159),num(f.standing));
  }
  return ok;
 };
})();

/* RAANA FACTION LOYALTY MODULE V16.160 */
(function(){
 'use strict';
 var enabled=setup.raanaFactionLoyaltyEnabledV16160;
 var change=setup.raanaLoyaltyChange;
 setup.raanaLoyaltyChange=function(k,d){
  if(!enabled())return setup.raanaLoyaltyGet(k);
  return change.apply(this,arguments);
 };
 var multiplier=setup.raanaLoyaltyMultiplier;
 setup.raanaLoyaltyMultiplier=function(k){return enabled()?multiplier.apply(this,arguments):1;};
 var eligible=setup.raanaFactionAttackEligible;
 setup.raanaFactionAttackEligible=function(){return enabled()?eligible.apply(this,arguments):[];};
 var conquest=setup.raanaMasterEligibility;
 setup.raanaMasterEligibility=function(k,method){
  if(!enabled()&&(method==='force'||method==='coup')&&setup.raanaModuleEnabledV16146('declare_master'))return {ok:false,reason:'Enable Faction Loyalty to use this conquest method.'};
  return conquest.apply(this,arguments);
 };
 var snapshot=setup.raanaMasterSnapshot;
 setup.raanaMasterSnapshot=function(k){var r=snapshot.apply(this,arguments);if(!enabled())r.loyalty=null;return r;};
 var noble=setup.raanaChildSendoffNobleBonusV1566;
 setup.raanaChildSendoffNobleBonusV1566=function(){var n=noble.apply(this,arguments);return enabled()?n:0;};
 var preview=setup.raanaChildSendoffDiplomacyPreview;
 setup.raanaChildSendoffDiplomacyPreview=function(){
  var t=preview.apply(this,arguments);
  if(enabled())return t;
  return t.split(';').map(function(x){return x.trim();}).filter(function(x){return !/\bLoyalty\b/i.test(x);}).join('; ')||'none (Faction Loyalty disabled)';
 };
 var apply=setup.raanaApplyChildSendoff;
 setup.raanaApplyChildSendoff=function(){
  var p=apply.apply(this,arguments);
  if(!enabled()){p.loyaltyApplied=false;p.loyaltyGain=0;p.nobleLoyaltyBonus=0;}
  return p;
 };
 setup.raanaLoyaltyOffBlockV16160=function(){
  var p=setup.raanaEnsureMaster().pendingMaster;
  if(p&&(p.method==='force'||p.method==='coup'))return 'Resolve the scheduled Loyalty-based takeover before disabling Faction Loyalty.';
  if(setup.raanaFactionAttackPending())return 'Resolve the pending faction attack before disabling Faction Loyalty.';
  return '';
 };
})();

/* RAANA REVERSIBLE WAR AND MINE MODULES V16.161 */
(function(){
 'use strict';
 setup.raanaWarOffBlockV16161=function(){
  var m=setup.raanaEnsureWar();
  if(!m)return '';
  if(m.pendingMaster)return 'Resolve the scheduled takeover before disabling House Wars.';
  if((m.globalEventActive&&m.globalEventActive.type==='war')||(Array.isArray(m.globalEventQueue)&&m.globalEventQueue.some(function(e){return e&&e.type==='war';})))return 'Finish the current political event cycle before disabling House Wars.';
  return '';
 };
 var set=setup.raanaExpandedSetV1677;
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(k!=='wars'&&k!=='mines')return set.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var m=setup.raanaExpandedEnsureV1677();
  if(m[k]===on)return true;
  if(k==='wars'&&!on&&setup.raanaWarOffBlockV16161())return false;
  if(!set.apply(this,arguments))return false;
  if(k==='wars'){
   var w=setup.raanaEnsureWar();
   if(w){w.standingCeiling={};var d=Number(State.variables.days);if(!on&&Number.isFinite(d))w.lastWarTickDay=Math.max(Number(w.lastWarTickDay)||0,Math.floor(d));}
  }
  if(!on&&k==='mines')State.variables.raanaSeraMineMenu=false;
  return true;
 };
 setup.raanaWarOffDialogV16161=function(){
  var message=setup.raanaWarOffBlockV16161();
  if(message){Dialog.setup('Module unavailable');Dialog.wiki(message+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();}
 };
})();

/* RAANA OPTIONAL SOCIAL ENGINE V16.162 */
(function(){
 'use strict';
 var roll=setup.RaanaEventRollEngine;
 setup.RaanaEventRollEngine=function(){
  if(!setup.raanaModuleEnabledV16146('social_events'))return {success:false,margin:null,roll:null,reason:'Social Events disabled'};
  return roll.apply(this,arguments);
 };
})();

/* RAANA KATANA MODULE V16.163 */
(function(){
 'use strict';
 function active(){return Object.values(State.variables.npc||{}).filter(function(n){return n&&Number(n.state)>=1;});}
 function tracks(){return active().filter(function(n){return n.mychild===true&&Number(n.age)<18&&Number(n.raanaNitojutsu||0)<1&&n.raanaNitoRollResolved!==true&&n.raanaNitoTrack&&n.raanaNitoTrack.continuousBlade===true;});}
 setup.raanaKatanaOffBlockV16163=function(){
  var v=State.variables;
  if(active().some(function(n){return n.meleeweapon==='dualpowerkatana';}))return 'Unequip all Dual Power Katanas from Household NPCs before disabling this module.';
  if(/(?:Combat|Fight|LootRoom|SlaveInventory|Arena|SMenu|EndExe)/i.test(String(v.return||''))||Number(v.action)===99||v.raanaAmbushActive===true)return 'Finish the current combat, loot or NPC equipment interaction before disabling this module.';
  return '';
 };
 setup.raanaKatanaOffWarningV16163=function(){return tracks().length?'Ongoing Nitōjutsu blade continuity will be permanently interrupted. Earned mastery, training records and unequipped weapons remain. Weapons cannot be used until the module is enabled again.':'';};
 var set=setup.raanaExpandedSetV1677;
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(k!=='katana')return set.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var v=State.variables,m=setup.raanaExpandedEnsureV1677();
  if(m[k]===on)return true;
  if(!on){
   if(setup.raanaKatanaOffBlockV16163())return false;
   if(setup.raanaKatanaOffWarningV16163()&&confirmed!==true)return false;
   tracks().forEach(function(n){n.raanaNitoTrack.continuousBlade=false;});
   // NPC roster is authoritative; clear any stale equipment UI caches only.
   ['av_meleeweapon','av_wpbefore','ar_meleeweapon'].forEach(function(f){if(v[f]==='dualpowerkatana')v[f]='fists';});
   if(Number(v.wopos)===97&&Number(v.event)===186){v.event=0;delete v.seestuff;delete v.removebutt;}
  }
  m[k]=on;return true;
 };
 setup.raanaKatanaRequestOffV16163=function(){
  var block=setup.raanaKatanaOffBlockV16163(),warn=setup.raanaKatanaOffWarningV16163();
  if(block){Dialog.setup('Module unavailable');Dialog.wiki(block+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;}
  if(warn){Dialog.setup('Disable Dual Power Katana?');Dialog.wiki(warn+'<br><br><<link "Cancel">><<run Dialog.close()>><</link>> &nbsp; <<link "Disable module">><<run Dialog.close()>><<if setup.raanaExpandedSetV1677("katana",false,true)>><<goto "OptionsMenu2">><<else>><<run setup.raanaKatanaRequestOffV16163()>><</if>><</link>>');Dialog.open();return false;}
  if(setup.raanaExpandedSetV1677('katana',false,false)){Engine.play('OptionsMenu2');return true;}return false;
 };
 ['raanaNitoDailyCheck','raanaNitoEducation','raanaNitoBirthday'].forEach(function(k){var fn=setup[k];setup[k]=function(){if(!setup.raanaExpandedEnabledV1677('katana')||!setup.raanaModuleEnabledV16146('child_development'))return false;return fn.apply(this,arguments);};});
})();

/* RAANA URBAN TITANS PRE-STORY SWITCH V16.164 */
(function(){
 'use strict';
 var defaults={schema:6,raidStarted:false,raidWon:false,raidPending:false,raidDefeated:false,raidAttempt:0,raidStrength:0,nextRaidDay:-1,nextRaidStrength:0,raidKind:'',nextRaidKind:'',occupationRaidInterval:7,kidnappedActnpcs:[],assaultActive:false,wall:0,inner1:0,inner2:0,boss:0,houseUnlocked:false,ambushPending:false,ambushDefeated:false,blockedNoCaptain:false,lastRaidDay:-999999};
 var own=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
 function present(x){return x!==undefined&&x!==null&&x!==false&&x!==0&&x!==''&&(!Array.isArray(x)||x.length>0);}
 function titanNpc(n){return n&&(n.raanaFirstTitan===true||n.raanaVeraKestrel===true||n.raanaMerchantDaughter===true||n.raanaTeenSurvivor===true||n.raanaTitanKidnapped===true||[373,374,375].indexOf(Number(n.raanaTitanLieutenant))>=0);}
 setup.raanaUrbanOffBlockV16164=function(){
  var v=State.variables,n=v.raanaNeighbor,m=v.raanaMaster||{};
  if(n&&(n.raidPending===true||n.ambushPending===true||n.assaultActive===true||present(n.kidnappedActnpcs)))return 'Resolve the pending Urban Titans event first.';
  if((m.globalEventActive&&m.globalEventActive.neighborRaid===true)||(Array.isArray(m.globalEventQueue)&&m.globalEventQueue.some(function(e){return e&&e.neighborRaid===true;})))return 'Resolve the pending Urban Titans report first.';
  if(Object.values(v.npc||{}).some(titanNpc))return 'This save contains Urban Titans characters or kidnapped NPC records. Disabling after the story starts is not yet supported.';
  if(Object.keys(v).some(function(k){return /^(?:raanaTitan|raanaLara|raanaVera|raanaNina|raanaMerchantDaughter|raanaFirstTitan)/.test(k)&&present(v[k]);}))return 'This save contains Urban Titans story or capture data. Disabling after the story starts is not yet supported.';
  if(n!=null){
   if(typeof n!=='object'||Array.isArray(n))return 'Urban Titans state is not recognized.';
   if(Object.keys(n).some(function(k){return !own(defaults,k)||(Array.isArray(defaults[k])?(!Array.isArray(n[k])||n[k].length!==0):n[k]!==defaults[k]);}))return 'Urban Titans has already started. Disabling after the story starts is not yet supported.';
  }
  return '';
 };
 var set=setup.raanaExpandedSetV1677;
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(k!=='urban')return set.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var m=setup.raanaExpandedEnsureV1677();
  if(m[k]===on)return true;
  if(!on&&setup.raanaUrbanOffBlockV16164())return false;
  m[k]=on;return true;
 };
 setup.raanaUrbanRequestOffV16164=function(){
  if(setup.raanaExpandedSetV1677('urban',false,false)){Engine.play('OptionsMenu2');return true;}
  var block=setup.raanaUrbanOffBlockV16164();
  Dialog.setup('Module unavailable');Dialog.wiki(block+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;
 };
})();

/* RAANA URBAN TITANS PROPERTY SEPARATION V16.165 */
/* RAANA URBAN TITANS CHARACTER RESET V16.166 */
(function(){
 'use strict';
 var previousSet=setup.raanaExpandedSetV1677;
 var propertyBlock=setup.raanaPropertyOffBlockV16155;
 var available=setup.raanaGarrisonAvailableV1643;
 var eligible=setup.raanaNeighborEligibleV1600;
 var own=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
 function built(n){return !!n&&n.garrisonRenovated===true;}
 function complete(n){return !!n&&n.houseUnlocked===true&&Number(n.boss)===0;}
 function propertyField(k){return /^garrison[A-Z]/.test(k);}
 function present(x){return x!==undefined&&x!==null&&x!==false&&x!==0&&x!==''&&(!Array.isArray(x)||x.length>0);}
 function titanRecord(n){return !!n&&(n.raanaFirstTitan===true||n.raanaVeraKestrel===true||n.raanaMerchantDaughter===true||n.raanaTeenSurvivor===true||n.raanaTitanKidnapped===true||[373,374,375].indexOf(Number(n.raanaTitanLieutenant))>=0);}
 // Explicit ownership: never wipe arbitrary prefixed data from other mods.
 var resetGlobals=['raanaLaraTitfuckV16120','raanaLaraRoute','raanaTitanLieutenantAdding','raanaNinaRescueRole','raanaLaraBathInviteKeyV16130','raanaLaraOfferAcceptedV16122','raanaMerchantDaughterAdding','raanaLaraAutoLoot','raanaTitanCapMaleV1658','raanaTitanCapMaleSingleV1658','raanaTitanCapFemaleV1669','raanaTitanCapFemaleSingleV1669','raanaNinaSkyguardExitPending','raanaLaraFirstDuelReward','raanaLaraBooksV1698','raanaTitanAddictionExempt','raanaVeraAdding','raanaVeraBusinessRollV1676','raanaFirstTitanAdding','raanaLaraBusinessRollV1676','raanaLaraGameOverV1699','raanaLaraJournalDoneV16102','raanaLaraOutfitV1693','raanaLaraRearV1693','raanaLaraSlotV1699','raanaTitanOrdinaryAddictionV1658'];
 var pendingGlobals=['raanaTitanLieutenantAdding','raanaMerchantDaughterAdding','raanaVeraAdding','raanaFirstTitanAdding','raanaNinaSkyguardExitPending'];
 var identity=['raanaFirstTitan','raanaVeraKestrel','raanaMerchantDaughter','raanaTeenSurvivor','raanaTitanLieutenant'];
 function owned(n){return !!n&&(n.raanaFirstTitan===true||n.raanaVeraKestrel===true||n.raanaMerchantDaughter===true||n.raanaTeenSurvivor===true||[373,374,375].indexOf(Number(n.raanaTitanLieutenant))>=0);}
 function records(v){return Object.keys(v.npc||{}).filter(function(k){return owned(v.npc[k]);});}
 function storyGlobals(v){return Object.keys(v).filter(function(k){return /^(?:raanaTitan|raanaLara|raanaVera|raanaNina|raanaMerchantDaughter|raanaFirstTitan)/.test(k)&&present(v[k]);});}
 function resetNeeded(v){return !initial(v.raanaNeighbor)||records(v).length>0||storyGlobals(v).length>0;}
 function cleanupRecords(v){
  var keys=records(v),t=State.temporary,flags=['npc','clearslot','justclear','deathevent','donateevent','selling','postcombat','atfurrys','armordestroy'];
  var removed=false,ids=keys.filter(function(k){return Number(v.npc[k].state)>=1;}).map(function(k){return Number(v.npc[k].actnpc)+1;});
  var favorites=Array.isArray(v.favbox)?v.favbox.slice():null;
  var saved={};flags.forEach(function(k){if(own(t,k))saved[k]=t[k];delete t[k];});
  try{
   keys.forEach(function(k){
    var n=v.npc[k];
    if(Number(n.state)>=1){
     t.npc=n;t.clearslot=Number(n.actnpc)+1;t.donateevent=true;t.deathevent=true;
     // Canonical permanent-removal branch, as used by faction send-off.
     SugarCube.Wikifier.wikifyEval('<<include ClearSlot>>');removed=true;
     if(Number(n.state)>=1||Object.values(v.slot||{}).some(function(x){return Number(x)===t.clearslot;}))throw new Error('ClearSlot did not remove '+k);
    }
    // Identity flags on inactive reusable records must not survive a new story.
    identity.forEach(function(f){delete n[f];});
    Object.keys(n).filter(function(f){return /^(?:raanaLara|raanaVera|raanaNina|raanaTitan)/.test(f);}).forEach(function(f){delete n[f];});
   });
   // Vanilla ClearSlot compares AV ids, which may be shared by different NPCs.
   if(favorites){[0,3,6,9].forEach(function(i){if(ids.indexOf(Number(favorites[i]))>=0){v.favbox[i]=-1;v.favbox[i+1]=0;v.favbox[i+2]='Empty';}else{v.favbox[i]=favorites[i];v.favbox[i+1]=favorites[i+1];v.favbox[i+2]=favorites[i+2];}});}
   if(removed)SugarCube.Wikifier.wikifyEval('<<include CAuto>>');
  }finally{flags.forEach(function(k){delete t[k];if(own(saved,k))t[k]=saved[k];});}
 }
 function activeCaptive(v){return Number(v.takensl)>0||Number(v.takeslot)>0||v.raanaMhBridgeActive===true||Object.values(v.taken||{}).some(function(c){return c&&Number(c.state)>0;});}
 var extraStoryFields=['bossRescueProcessed','bossRescuedNames','firstTitan','lastRaidReport','merchantDaughter','ninaChoice','ninaNpcId','ninaSentDay','ninaSkyguardVisitDone','veraKestrel','armoryLooted','cellarLooted','wallHealthV1669','bossFinalizedV1670','genericNamesV1669','laraControlAwardedV1661','laraControlVictoryDayV1661','laraControlAwardDayV1661','laraWeaponLootPreparedV1670','lieutenantAvatarV1671','surrenderedV1671'];
 function initial(n,unknownOnly){var d={schema:6,raidStarted:false,raidWon:false,raidPending:false,raidDefeated:false,raidAttempt:0,raidStrength:0,nextRaidDay:-1,nextRaidStrength:0,raidKind:'',nextRaidKind:'',occupationRaidInterval:7,kidnappedActnpcs:[],assaultActive:false,wall:0,inner1:0,inner2:0,boss:0,houseUnlocked:false,ambushPending:false,ambushDefeated:false,blockedNoCaptain:false,lastRaidDay:-999999};return !Object.keys(n||{}).some(function(k){return !propertyField(k)&&(unknownOnly?(!own(d,k)&&extraStoryFields.indexOf(k)<0):(!own(d,k)||(Array.isArray(d[k])?(!Array.isArray(n[k])||n[k].length!==0):n[k]!==d[k])));});}
 setup.raanaGarrisonAvailableV1643=function(){
  if(!setup.raanaExpandedEnabledV1677('garrison'))return false;
  var n=setup.raanaNeighborEnsureV1600();
  return built(n)||(setup.raanaExpandedEnabledV1677('urban')&&available.apply(this,arguments));
 };
 // Do not put a new merchant-house assault on top of an existing Garrison.
 setup.raanaNeighborEligibleV1600=function(){return !built(State.variables.raanaNeighbor)&&eligible.apply(this,arguments);};
 setup.raanaPropertyOffBlockV16155=function(k){
  var reason=propertyBlock.apply(this,arguments),n=State.variables.raanaNeighbor;
  if(k==='garrison'&&reason==='Resolve the pending Redhaven event before disabling this module.'&&complete(n)&&n.raidPending!==true&&n.ambushPending!==true)return '';
  return reason;
 };
 setup.raanaUrbanOffBlockV16164=function(){
  var v=State.variables,n=v.raanaNeighbor,m=v.raanaMaster||{};
  if(n!=null&&(typeof n!=='object'||Array.isArray(n)))return 'Urban Titans state is not recognized.';
  if(!initial(n,true))return 'Unknown Urban Titans state fields; reset is blocked to protect other data.';
  if(n&&(n.raidPending===true||n.ambushPending===true||(n.assaultActive===true&&!complete(n))||present(n.kidnappedActnpcs)))return 'Resolve the pending Urban Titans event first.';
  if((m.globalEventActive&&m.globalEventActive.neighborRaid===true)||(Array.isArray(m.globalEventQueue)&&m.globalEventQueue.some(function(e){return e&&e.neighborRaid===true;})))return 'Resolve the pending Urban Titans report first.';
  if(Object.values(v.npc||{}).some(function(x){return x&&x.raanaTitanKidnapped===true;}))return 'Resolve the pending Urban Titans kidnapping first.';
  if(storyGlobals(v).some(function(k){return resetGlobals.indexOf(k)<0;}))return 'Unknown Urban Titans data; reset is blocked to protect other data.';
  if(pendingGlobals.some(function(k){return present(v[k]);})||(resetNeeded(v)&&activeCaptive(v)))return 'Finish processing all captives and pending events before resetting Urban Titans.';
  if(n&&n.ninaChoice==='skyguard'&&n.ninaSkyguardVisitDone!==true)return 'Finish the pending Nina Skyguard storyline first.';
  var targets=records(v).map(function(k){return [k,v.npc[k]];}).filter(function(pair){return Number(pair[1].state)>=1;});
  if(targets.some(function(pair){var x=pair[1];return !Number.isInteger(Number(x.actnpc))||pair[0]!=='av'+(Number(x.actnpc)+1)||!Object.values(v.slot||{}).some(function(y){return Number(y)===Number(x.actnpc)+1;});}))return 'An Urban Titans character has an invalid Household slot. Reset is blocked.';
  if(targets.some(function(pair){return Number(pair[1].pregnant)>0||Number(pair[1].title)===901&&v.raanaHeirEventV16143;}))return 'Resolve the character pregnancy or pending Heir event before disabling Urban Titans.';
  // V16.169: only block a pregnancy if its actual father is being removed.
  // Match the locked-ref precedence of raanaPregnancyFatherV14; never allocate a lineage ID here.
  if(targets.length&&Object.values(v.npc||{}).some(function(x){
   if(!x||Number(x.state)<1||!(Number(x.pregnant)>0))return false;
   var ref=x.raanaPregnancyFatherLockedRef||x.raanaPregnancyFatherRef;
   if(!ref||ref==='MC')return false;
   var father=setup.raanaFindNpcByRefV14(ref);
   return targets.some(function(pair){return pair[1]===father;});
  }))return 'Resolve pending NPC parentage involving an Urban Titans character before disabling Urban Titans.';
  if(v.raanaLaraGameOverV1699)return 'Resolve the pending Lara ending first.';
  if(!initial(n)&&n&&present(n.laraControlVictoryDayV1661)&&n.laraControlAwardedV1661!==true)return 'Resolve the pending victory reward first.';
  return '';
 };
 setup.raanaUrbanOffWarningV16165=function(){var v=State.variables;return !resetNeeded(v)?'':'Urban Titans story progress and its unique characters will be permanently removed. Equipped weapons and armor are returned through normal Household removal. Previously earned rewards, ordinary NPCs, family records and the existing Garrison remain. The story cannot start again while the Garrison remains built.';};
 setup.raanaExpandedSetV1677=function(k,on,confirmed){
  if(k!=='urban')return previousSet.apply(this,arguments);
  if(typeof on!=='boolean')return false;
  var m=setup.raanaExpandedEnsureV1677();if(m[k]===on)return true;
  if(!on){
   if(setup.raanaUrbanOffBlockV16164())return false;
   if(setup.raanaUrbanOffWarningV16165()){
    if(confirmed!==true)return false;
    var v=State.variables,backup;
    try{
     backup=SugarCube.Util.clone(v);
     cleanupRecords(v);
     resetGlobals.forEach(function(k){delete v[k];});
     var n=v.raanaNeighbor||{};v.raanaNeighbor=n;
     Object.keys(n).forEach(function(f){if(!propertyField(f))delete n[f];});
     setup.raanaNeighborEnsureV1600();
     if(!previousSet.call(this,k,on,confirmed))throw new Error('Urban switch rejected after cleanup');
     return true;
    }catch(e){
     if(backup){Object.keys(v).forEach(function(f){delete v[f];});Object.keys(backup).forEach(function(f){v[f]=backup[f];});}
     console.error('Urban Titans reset rolled back',e);setup.raanaUrbanResetErrorV16166=true;return false;
    }
   }
  }
  return previousSet.call(this,k,on,confirmed);
 };
 setup.raanaUrbanRequestOffV16164=function(){
  if(setup.raanaUrbanResetErrorV16166){delete setup.raanaUrbanResetErrorV16166;Dialog.setup('Reset not completed');Dialog.wiki('The reset was rolled back. Urban Titans remains enabled. Please report the console error before trying again.<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;}
  var block=setup.raanaUrbanOffBlockV16164(),warning=setup.raanaUrbanOffWarningV16165();
  if(block){Dialog.setup('Module unavailable');Dialog.wiki(block+'<br><br><<link "Close">><<run Dialog.close()>><</link>>');Dialog.open();return false;}
  if(warning){Dialog.setup('Disable Urban Titans?');Dialog.wiki(warning+'<br><br><<link "Cancel">><<run Dialog.close()>><</link>> &nbsp; <<link "Disable module">><<run Dialog.close()>><<if setup.raanaExpandedSetV1677("urban",false,true)>><<goto "OptionsMenu2">><<else>><<run setup.raanaUrbanRequestOffV16164()>><</if>><</link>>');Dialog.open();return false;}
  if(setup.raanaExpandedSetV1677('urban',false,false)){Engine.play('OptionsMenu2');return true;}return false;
 };
})();

/* RAANA RETIRED TEST SPEED MIGRATION V17.0 */
(function(){
 'use strict';
 setup.raanaRetireTestSpeedsV170=function(){
  var v=State.variables;
  if(Number(v.speedkids)===2||Number(v.speedkids)===3)v.speedkids=0;
  if(Number(v.pregage)===100)v.pregage=1;
  if(v.raanaModulesV16146&&typeof v.raanaModulesV16146==='object')delete v.raanaModulesV16146.growth_speed;
  if(Number(v.optionspage)>10)v.optionspage=10;
 };
 $(document).on(':passageinit.raanaRetireTestSpeedsV170',setup.raanaRetireTestSpeedsV170);
})();

/* RAANA INHERITED APPEARANCE V16.171 */
(function(){
 'use strict';
 const field='raanaInheritedAppearanceV16171';
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const sex=n=>n&&[0,1,'0','1'].includes(n.sex)?Number(n.sex):null;
 const adult=n=>!!n&&Number.isFinite(Number(n.age))&&Number(n.age)>=18;
 const valid=r=>!!r&&[0,1].includes(r.sex)&&((r.kind==='ava')||(r.kind==='vanilla'&&Number.isInteger(r.id)&&r.id>0&&r.id<=999));
 // Birth origin is independent of vanilla's direct-child relationship flag.
 setup.raanaAppearanceDescendantV16171=function(n){
  return !!n&&(n.mychild===true||n.raanaHouseBornV16143===true||
    (Array.isArray(n.raanaParents)&&n.raanaParents.some(Boolean))||valid(n[field]));
 };
 setup.raanaAppearanceFounderV16171=function(n){
  if(!adult(n)||n.raanaAncestryRecordV16137==='MC'||n.raanaLineageId==='MC'||
     setup.raanaAppearanceDescendantV16171(n)||sex(n)===null||!setup.raanaUniqueNpcRememberV16136(n))return null;
  if(n.raanaFirstTitan===true)return {kind:'ava',sex:sex(n)};
  const id=Number(n.girlid);
  return Number.isInteger(id)&&id>0&&id<=999?{kind:'vanilla',id:id,sex:sex(n)}:null;
 };
 // Traverse both branches. Reject corrupt cycles instead of turning them into ancestry.
 // A founder reached at two valid depths is still one candidate, regardless of shared paths.
 setup.raanaAppearanceCandidatesV16171=function(a,links,s){
  if(!a||!a.records||!a.appearanceV16171||![0,1].includes(s))return [];
  const records=a.records, marks=new Map(), stack=[];
  for(const id of links)if(id&&id!=='MC')stack.push([id,false]);
  while(stack.length){
   const [id,exit]=stack.pop(); if(!records[id])continue;
   if(exit){marks.set(id,2);continue;}
   if(marks.get(id)===1)return [];
   if(marks.get(id)===2)continue;
   marks.set(id,1);stack.push([id,true]);
   for(const p of records[id].slice(1,3))if(p&&p!=='MC')stack.push([p,false]);
  }
  const todo=links.filter(x=>x&&x!=='MC').map(x=>[x,1]),seen=new Set(),found=new Set();
  for(let i=0;i<todo.length;i++){
   const [id,depth]=todo[i], residue=depth%3, key=id+':'+residue;
   if(seen.has(key)||!records[id])continue;seen.add(key);
   const r=a.appearanceV16171[id];
   if(id!=='MC'&&residue===0&&!(a.nonFounderV16171&&own(a.nonFounderV16171,id))&&valid(r)&&r.sex===s)found.add(id);
   for(const p of records[id].slice(1,3))if(p&&p!=='MC')todo.push([p,depth+1]);
  }
  return Array.from(found).sort();
 };
 setup.raanaAppearanceBirthV16171=function(baby,a,links){
  // Nursery objects may be recycled. Assign exactly at the existing birth hook.
  delete baby[field];
  if(!setup.raanaModuleEnabledV16146('inherited_appearance'))return;
  const ids=setup.raanaAppearanceCandidatesV16171(a,links,sex(baby));
  if(ids.length){const id=ids[Math.floor(Math.random()*ids.length)];baby[field]=Object.assign({},a.appearanceV16171[id]);}
 };
 setup.raanaAppearanceMaterializeV16171=function(n,baby){
  delete n[field];
  if(valid(baby[field])&&baby[field].sex===sex(n))n[field]=Object.assign({},baby[field]);
  delete baby[field];
 };
 // Only personal AV URLs and explicitly owned generic avatar images qualify.
 // Keep the vanilla filename and use a per-image fallback, not a global AV map.
 const source=/^(C:\/Telsior\/)?((?:Mods\/Sandman\/)?Pics)\/+((?:AvRan\/)?Av(\d+)|AvGen1?|AvRan\/Body\d+)\/([A-Za-z0-9_][A-Za-z0-9_.-]*\.(?:png|jpe?g|webp))$/i;
 const spriteSource=/^(C:\/Telsior\/)?((?:Mods\/Sandman\/)?Pics)\/+Combat\/(av\d+(?:ko)?|wega[1-4])\.png$/i;
 const suffix='#hw-av-fallback=';
 function eligible(n){return adult(n)&&!(Number(n.transformed)>0)&&valid(n[field])&&n[field].sex===sex(n);}
 setup.raanaInheritedGraphicV16171=function(original,n,allowGeneric){
  if(typeof original!=='string'||!eligible(n)||original.includes(suffix))return original;
  const m=source.exec(original);if(!m||/_kid\./i.test(m[5]))return original;
  if(m[4]!==undefined?Number(m[4])!==Number(n.girlid):allowGeneric!==true)return original;
  const r=n[field], root=r.kind==='ava'?'Mods/HouseWars/AvA':((m[1]||'')+m[2]+'/'+(r.id>=100?'AvRan/':'')+'Av'+r.id);
  const resolved=root+'/'+m[5];if(resolved===original)return original;
  return resolved+suffix+encodeURIComponent(original);
 };
 setup.raanaAppearanceFollowerV16171=function(actnpc){
  if(actnpc===null||actnpc===undefined||actnpc===''||!Number.isInteger(Number(actnpc))||Number(actnpc)<0)return null;
  const n=(State.variables.npc||{})['av'+(Number(actnpc)+1)];
  return n&&Number(n.state)>=1&&Number(n.actnpc)===Number(actnpc)?n:null;
 };
 // Match FoPic's existing purely graphical avatar-to-sprite selection.
 function spriteId(id){
  if(id>=300)return [350,353,354,356,359].includes(id)?id:300;
  if(id>=101)return [132,179,202,203,207,211,213].includes(id)?id:101;
  return id;
 }
 setup.raanaInheritedCombatSpriteV16171=function(original,pos,slot,id,age,s,trans,ko,armor){
  if(typeof original!=='string'||original.includes(suffix)||![1,2,3,4].includes(pos)||
     !Number.isInteger(slot)||slot<0||!Number.isInteger(id)||id<=0||
     !Number.isFinite(age)||age<18||![0,1].includes(s)||Number(trans)>0||id===353)return original;
  const v=State.variables,prefix='cs'+pos+'_',n=setup.raanaAppearanceFollowerV16171(v[prefix+'actnpc']);
  // Require the live NPC to agree with the combat snapshot; never select by avatar alone.
  if(!eligible(n)||Number(n.girlid)!==id||sex(n)!==s||Number(n.combatid)!==slot||
     Number(n.age)!==age||v[prefix+'name']!==n.girlname)return original;
  const r=n[field],m=spriteSource.exec(original);
  // AvA has no verified independent combat sprite filenames. Keep vanilla in that case.
  if(!m||r.kind!=='vanilla'||r.id===353)return original;
  const actual=m[3].toLowerCase();let target;
  if(actual==='wega'+pos){
   if(ko===true||armor!=='wega'||r.id!==27)return original;
   target='av27';
  }else{
   if(actual!=='av'+spriteId(id)+(ko===true?'ko':''))return original;
   target='av'+spriteId(r.id)+(ko===true?'ko':'');
  }
  if(actual===target)return original;
  return (m[1]||'')+m[2]+'/Combat/'+target+'.png'+suffix+encodeURIComponent(original);
 };
 function fallback(img){
  if(!img||img.tagName!=='IMG')return;
  const path=img.getAttribute('src')||'',pos=path.indexOf(suffix);
  if(pos<0)return;
  try{const old=decodeURIComponent(path.slice(pos+suffix.length));if(source.test(old)||spriteSource.test(old))img.setAttribute('src',old);}catch(e){}
 }
 document.addEventListener('error',e=>fallback(e.target),true);
 $(document).on(':passagedisplay.raanaAppearanceV16171',function(){
  document.querySelectorAll('img[src*="'+suffix+'"]').forEach(img=>{if(img.complete&&!img.naturalWidth)fallback(img);});
 });
 // Existing artwork hooks already carry the actual NPC. Preserve all original behavior.
 const oldPic=setup.raanaLaraAvAPicV1690;
 setup.raanaLaraAvAPicV1690=function(root,name,n){return setup.raanaInheritedGraphicV16171(oldPic.apply(this,arguments),n,true);};
 const oldPortrait=setup.raanaLaraPortraitV1691;
 setup.raanaLaraPortraitV1691=function(path,n){return setup.raanaInheritedGraphicV16171(oldPortrait.apply(this,arguments),n,true);};
 // Shared armor previews retain their canonical asset names and original fallbacks.
 // This helper has no dependency on Lara's identity or wardrobe selection.
 setup.raanaAppearanceArmorV16171=function(name,npc,age,original){
  if(typeof original!=='string'||original.includes(suffix)||!Number.isFinite(Number(age))||Number(age)<18||!eligible(npc)||!['hulc.png','wega.png'].includes(name))return original;
  const m=source.exec(original);if(!m||m[4]!==undefined)return original;
  if(name==='wega.png'&&m[5].toLowerCase()!==(sex(npc)===1?'wegamale.png':'wegafem.png'))return original;
  if(name==='hulc.png'&&!/^hulc[0-9]+\.png$/i.test(m[5]))return original;
  const r=npc[field], root=r.kind==='ava'?'Mods/HouseWars/AvA':((m[1]||'')+m[2]+'/'+(r.id>=100?'AvRan/':'')+'Av'+r.id);
  return root+'/'+name+suffix+encodeURIComponent(original);
 };
 const oldArmor=setup.raanaLaraGenericArmorV1695;
 setup.raanaLaraGenericArmorV1695=function(name,body,npc,age,original){
  const prior=oldArmor.apply(this,arguments);
  return prior===original?setup.raanaAppearanceArmorV16171(name,npc,age,original):prior;
 };
 const oldTroop=setup.raanaLaraTroopV16102;
 setup.raanaLaraTroopV16102=function(path,slot){return setup.raanaInheritedGraphicV16171(oldTroop.apply(this,arguments),setup.raanaAppearanceFollowerV16171(slot),false);};
 // Never extend a Lara-specific identity predicate. It is also used to
 // select character-specific branches. Only portrait ownership may be extended.
 setup.raanaAppearancePortraitFavoriteV16171=function(list,slot,id,name){
  const prev=setup.raanaLaraFavoriteV1691(list,slot,id);if(prev)return prev;
  if(slot===null||slot===undefined||slot===''||!Number.isInteger(Number(slot))||Number(slot)<1||typeof name!=='string'||!name)return null;
  const n=list&&list['av'+slot];
  return n&&Number(n.state)>=1&&Number(n.actnpc)===Number(slot)-1&&Number(n.girlid)===Number(id)&&n.girlname===name&&eligible(n)?n:null;
 };
 setup.raanaAppearancePortraitOwnerV16171=function(list,id,name){
  const prev=setup.raanaLaraOwnerV1691(list,id,name);if(prev)return prev;
  if(typeof name!=='string'||!name||id===null||id===undefined||id===''||!Number.isInteger(Number(id))||Number(id)<1)return null;
  const matches=Object.values(list||{}).filter(n=>n&&Number(n.state)>=1&&Number(n.girlid)===Number(id)&&n.girlname===name);
  return matches.length===1&&eligible(matches[0])?matches[0]:null;
 };
})();

/* RAANA VANILLA SAVE FORMAT UI V16.171 */
(function(){
 'use strict';
 setup.raanaRestoreVanillaSaveFormatV16171=function(){
  var api=setup.raanaSaveStorageV16126;
  if(!api||typeof api.disable!=='function'||typeof api.optedOut!=='function'){
   window.alert('Save storage is unavailable. No conversion attempted.');return false;
  }
  if(!window.confirm('Restore the original vanilla format for ALL browser save slots, including autosave and quick saves, and disable automatic compression? Close all other game tabs and export important saves first. Mod-specific save contents are not removed.'))return false;
  try{
   var result=api.disable();
   if(!result||result.supported!==true||result.enabled!==false)throw new Error('Vanilla archive format could not be confirmed.');
   if(!api.optedOut())throw new Error('The archive is in vanilla format, but the automatic compression opt-out could not be saved. Do not reload House Wars before retrying.');
   window.alert('Vanilla save format restored. Automatic compression is OFF in this browser profile. Mod-specific save contents are unchanged; vanilla gameplay compatibility is not guaranteed. You can now close House Wars and open vanilla.');return true;
  }catch(e){window.alert('Restore not confirmed: '+(e&&e.message?e.message:String(e))+' Export important saves and retry before opening vanilla.');return false;}
 };
})();
