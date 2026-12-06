/* THIS FILE WAS MADE BY CHATGPT.
    I decided to use it to make a gladiator character builder
        that is why there is over 1600 lines of code. (Professor Gordon I want your feedback on the llms capabilities) */


/* ==============================
   Historical Equipment Data
============================== */

const gear = {

    Helmet: {
        murmillo: [
            "Murmillo Helmet",
            "A broad-brimmed helmet with a crest and protective face grille."
        ],
        thraex: [
            "Thraex Helmet",
            "A crested helmet often decorated with a griffin."
        ],
        secutor: [
            "Secutor Helmet",
            "A smooth rounded helmet with small eye openings."
        ],
        none: [
            "None",
            "No helmet; characteristic of the Retiarius."
        ]
    },

    Weapon: {
        gladius: [
            "Gladius",
            "A short straight sword used by several gladiator classes."
        ],
        sica: [
            "Sica",
            "A curved sword associated with the Thraex."
        ],
        trident: [
            "Trident & Net",
            "The characteristic weapons of the Retiarius."
        ]
    },

    Shield: {
        scutum: [
            "Scutum",
            "A large shield providing substantial body coverage."
        ],
        parmula: [
            "Parmula",
            "A small shield associated with the Thraex."
        ],
        none: [
            "None",
            "The Retiarius typically fought without a shield."
        ]
    },

    Armor: {
        manica: [
            "Manica",
            "A protective arm guard."
        ],
        ocreae: [
            "Ocreae",
            "Greaves protecting the lower legs."
        ],
        both: [
            "Manica & Ocreae",
            "Combined arm and leg protection."
        ],
        galerus: [
            "Manica & Galerus",
            "Arm protection and a raised shoulder guard associated with the Retiarius."
        ],
        none: [
            "None",
            "No additional armor selected."
        ]
    }

};


/* ==============================
   Gladiator Class Presets
============================== */

const classes = {

    Murmillo: {

        description:
            "A heavily equipped fighter with a large shield and short sword.",

        gear: {
            Helmet: "murmillo",
            Weapon: "gladius",
            Shield: "scutum",
            Armor: "both"
        }

    },

    Thraex: {

        description:
            "A fighter distinguished by a curved sword, small shield and tall greaves.",

        gear: {
            Helmet: "thraex",
            Weapon: "sica",
            Shield: "parmula",
            Armor: "both"
        }

    },

    Retiarius: {

        description:
            "A lightly equipped fighter using a trident and net.",

        gear: {
            Helmet: "none",
            Weapon: "trident",
            Shield: "none",
            Armor: "galerus"
        }

    }

};


/* ==============================
   Application State
============================== */

const $ = id => document.getElementById(id);

let currentClass = "Murmillo";

let category = "Weapon";

let loadout = {
    ...classes.Murmillo.gear
};


/* ==============================
   SVG Equipment Icons
============================== */

function icon(id) {

    const metal = "#b8a17a";
    const edge = "#e0c89a";
    const dark = "#66533b";
    const red = "#873e30";

    const shapes = {

        /* Murmillo Helmet */

        murmillo: `
            <path
                d="M28 23 Q25 1 57 4 L76 23Z"
                fill="${red}"
            />

            <path
                d="M22 60 V36 Q22 12 50 12
                   Q78 12 78 36 V60 L65 74 H35Z"
                fill="${metal}"
            />

            <path
                d="M15 35 H85"
                stroke="${edge}"
                stroke-width="5"
            />

            <rect
                x="28" y="39"
                width="44" height="17"
                fill="${dark}"
            />

            ${[33, 42, 51, 60, 69].map(x => `
                <path
                    d="M${x} 39 V56"
                    stroke="${edge}"
                    stroke-width="3"
                />
            `).join("")}
        `,


        /* Thraex Helmet */

        thraex: `
            <path
                d="M28 25 L34 5 63 8 79 25Z"
                fill="${red}"
            />

            <path
                d="M22 60 V36 Q22 12 50 12
                   Q78 12 78 36 V60 L65 74 H35Z"
                fill="${metal}"
            />

            <path
                d="M12 35 H88"
                stroke="${edge}"
                stroke-width="5"
            />

            <rect
                x="28" y="39"
                width="44" height="17"
                fill="${dark}"
            />

            ${[33, 42, 51, 60, 69].map(x => `
                <path
                    d="M${x} 39 V56"
                    stroke="${edge}"
                    stroke-width="3"
                />
            `).join("")}
        `,


        /* Secutor Helmet */

        secutor: `
            <path
                d="M22 60 V36 Q22 9 50 9
                   Q78 9 78 36 V60 L65 74 H35Z"
                fill="${metal}"
            />

            <circle
                cx="39" cy="43" r="5"
                fill="${dark}"
            />

            <circle
                cx="61" cy="43" r="5"
                fill="${dark}"
            />
        `,


        /* Gladius */

        gladius: `
            <path
                d="M45 60 L43 20 50 3 57 20 55 60Z"
                fill="#b9b7ac"
                stroke="${edge}"
            />

            <path
                d="M35 60 H65 M50 62 V78"
                stroke="${metal}"
                stroke-width="6"
            />
        `,


        /* Sica */

        sica: `
            <path
                d="M47 60 Q15 31 40 5
                   Q31 33 58 54Z"
                fill="#b9b7ac"
                stroke="${edge}"
            />

            <path
                d="M40 63 L61 53 M51 61 L61 77"
                stroke="${metal}"
                stroke-width="6"
            />
        `,


        /* Trident and Net */

        trident: `
            <path
                d="M35 78 V8
                   M35 33 Q12 33 12 8
                   M35 33 Q58 33 58 8"
                fill="none"
                stroke="${metal}"
                stroke-width="4"
            />

            <path
                d="M62 40 L92 40 92 75 62 75Z
                   M62 40 L92 75
                   M72 40 L92 64
                   M62 52 L82 75
                   M92 40 L62 75
                   M82 40 L62 64
                   M92 52 L72 75"
                fill="none"
                stroke="${edge}"
                stroke-width="1.5"
            />
        `,


        /* Scutum */

        scutum: `
            <rect
                x="25" y="7"
                width="50" height="70"
                rx="8"
                fill="${red}"
                stroke="${edge}"
                stroke-width="4"
            />

            <path
                d="M50 15 V70 M32 42 H68"
                stroke="${edge}"
                stroke-width="3"
            />

            <circle
                cx="50" cy="42" r="9"
                fill="${metal}"
            />
        `,


        /* Parmula */

        parmula: `
            <rect
                x="21" y="14"
                width="58" height="58"
                rx="5"
                fill="${red}"
                stroke="${edge}"
                stroke-width="4"
            />

            <circle
                cx="50" cy="43" r="12"
                fill="${metal}"
            />
        `,


        /* Manica */

        manica: `
            <path
                d="M30 8 H70 L61 76 H39Z"
                fill="${metal}"
                stroke="${edge}"
            />

            ${[20, 31, 42, 53, 64].map(y => `
                <path
                    d="M34 ${y} H66"
                    stroke="${dark}"
                    stroke-width="3"
                />
            `).join("")}
        `,


        /* Ocreae */

        ocreae: `
            <path
                d="M23 8 H45 L41 76 H27Z
                   M55 8 H77 L73 76 H59Z"
                fill="${metal}"
                stroke="${edge}"
            />

            <path
                d="M34 15 V68 M66 15 V68"
                stroke="${dark}"
                stroke-width="2"
            />
        `,


        /* Manica and Galerus */

        galerus: `
            <path
                d="M15 30 H42 L38 76 H20Z
                   M50 12 Q78 4 85 30
                   L65 45 50 30Z"
                fill="${metal}"
                stroke="${edge}"
            />

            <path
                d="M20 42 H39
                   M20 52 H39
                   M20 62 H39"
                stroke="${dark}"
                stroke-width="3"
            />
        `,


        /* No Equipment */

        none: `
            <circle
                cx="50" cy="42" r="25"
                fill="none"
                stroke="${metal}"
                stroke-width="3"
            />

            <path
                d="M32 60 L68 24"
                stroke="${metal}"
                stroke-width="3"
            />
        `

    };


    /* Combined Arm and Leg Armor */

    shapes.both = `
        <g transform="translate(-8 8) scale(.65)">
            ${shapes.manica}
        </g>

        <g transform="translate(35 8) scale(.65)">
            ${shapes.ocreae}
        </g>
    `;


    return `
        <svg
            viewBox="0 0 100 85"
            aria-hidden="true"
            focusable="false"
        >
            ${shapes[id] || shapes.none}
        </svg>
    `;

}


/* ==============================
   Live Gladiator Character
============================== */

function renderCharacter() {

    const helmet = loadout.Helmet;
    const weapon = loadout.Weapon;
    const shield = loadout.Shield;
    const armor = loadout.Armor;

    let helmetLayer = "";
    let weaponLayer = "";
    let shieldLayer = "";
    let armorLayer = "";


    /* ==============================
       Murmillo Helmet
    ============================== */

    if (helmet === "murmillo") {

        helmetLayer = `

            <path
                d="M98 43 Q92 15 125 10
                   L145 25 L139 44Z"
                fill="#903f2d"
                stroke="#c6a674"
                stroke-width="2"
            />

            <path
                d="M94 74 V52 Q94 31 120 31
                   Q146 31 146 52 V78
                   L137 94 H103Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M86 52 H154"
                stroke="#c6a674"
                stroke-width="5"
            />

            <rect
                x="101" y="61"
                width="38" height="18"
                fill="#382e23"
            />

            ${[105, 112, 119, 126, 133].map(x => `
                <path
                    d="M${x} 61 V79"
                    stroke="#c6a674"
                    stroke-width="3"
                />
            `).join("")}

        `;

    }


    /* ==============================
       Thraex Helmet
    ============================== */

    else if (helmet === "thraex") {

        helmetLayer = `

            <path
                d="M96 45 L99 25 L115 13
                   L130 20 L143 8 L151 22
                   L143 45Z"
                fill="#a34b35"
                stroke="#d5b17a"
                stroke-width="2"
            />

            <path
                d="M94 74 V51 Q94 31 120 31
                   Q146 31 146 51 V79
                   L137 94 H103Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M82 53 Q120 45 158 53"
                fill="none"
                stroke="#d5b17a"
                stroke-width="6"
            />

            <rect
                x="100" y="61"
                width="40" height="19"
                fill="#382e23"
            />

            ${[104, 112, 120, 128, 136].map(x => `
                <path
                    d="M${x} 61 V80"
                    stroke="#d5b17a"
                    stroke-width="3"
                />
            `).join("")}

        `;

    }


    /* ==============================
       Secutor Helmet
    ============================== */

    else if (helmet === "secutor") {

        helmetLayer = `

            <path
                d="M94 76 V53 Q94 27 120 27
                   Q146 27 146 53 V76
                   L137 95 H103Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M120 29 V53"
                stroke="#e0c598"
                stroke-width="3"
            />

            <circle
                cx="110" cy="65" r="5"
                fill="#211a14"
            />

            <circle
                cx="130" cy="65" r="5"
                fill="#211a14"
            />

            <path
                d="M106 83 Q120 90 134 83"
                stroke="#756044"
                stroke-width="2"
                fill="none"
            />

        `;

    }


    /* ==============================
       Gladius Weapon
    ============================== */

    if (weapon === "gladius") {

        weaponLayer = `

            <path
                d="M58 178 L29 94 L26 74
                   L43 91 L67 175Z"
                fill="url(#steel)"
                stroke="#eee0c1"
                stroke-width="1.5"
            />

            <path
                d="M32 91 L62 176"
                stroke="#77766e"
                stroke-width="1"
            />

            <path
                d="M49 181 L73 173"
                stroke="#b69a68"
                stroke-width="6"
            />

            <path
                d="M61 180 L66 195"
                stroke="#523724"
                stroke-width="6"
            />

            <circle
                cx="66" cy="195" r="4"
                fill="#b69a68"
            />

        `;

    }


    /* ==============================
       Sica Weapon
    ============================== */

    else if (weapon === "sica") {

        weaponLayer = `

            <path
                d="M57 178 Q13 128 31 83
                   Q34 129 68 171Z"
                fill="url(#steel)"
                stroke="#eee0c1"
                stroke-width="1.5"
            />

            <path
                d="M48 181 L73 169"
                stroke="#b69a68"
                stroke-width="6"
            />

            <path
                d="M61 177 L68 194"
                stroke="#523724"
                stroke-width="6"
            />

            <circle
                cx="68" cy="194" r="4"
                fill="#b69a68"
            />

        `;

    }


    /* ==============================
       Trident and Net
    ============================== */

    else if (weapon === "trident") {

        weaponLayer = `

            <path
                d="M65 270 L35 49"
                stroke="#65452b"
                stroke-width="7"
                stroke-linecap="round"
            />

            <path
                d="M63 270 L33 49"
                stroke="#ad8551"
                stroke-width="2"
            />

            <path
                d="M35 51 L30 14
                   M35 43 Q15 43 13 17
                   M35 43 Q54 38 48 11"
                stroke="#c3c0b3"
                stroke-width="4"
                fill="none"
                stroke-linecap="round"
            />

            <path
                d="M30 7 L26 18 L34 17Z
                   M12 10 L9 21 L17 19Z
                   M47 4 L44 15 L52 13Z"
                fill="#ddd9ce"
            />

            <g transform="translate(166 180) rotate(-8)">

                <path
                    d="M0 0 Q22 -12 44 0
                       L38 55 Q20 65 5 55Z"
                    fill="#9c8051"
                    fill-opacity="0.15"
                    stroke="#bca47b"
                    stroke-width="1.5"
                />

                ${[5, 15, 25, 35].map(x => `
                    <path
                        d="M${x} 0 L${x + 4} 56"
                        stroke="#bca47b"
                        stroke-width="1"
                    />
                `).join("")}

                ${[8, 18, 28, 38, 48].map(y => `
                    <path
                        d="M3 ${y} H41"
                        stroke="#bca47b"
                        stroke-width="1"
                    />
                `).join("")}

            </g>

        `;

    }


    /* ==============================
       Scutum Shield
    ============================== */

    if (shield === "scutum") {

        shieldLayer = `

            <rect
                x="153" y="130"
                width="62" height="108"
                rx="9"
                fill="url(#shield-red)"
                stroke="#c6a674"
                stroke-width="4"
            />

            <rect
                x="160" y="137"
                width="48" height="94"
                rx="4"
                fill="none"
                stroke="#c6a674"
            />

            <path
                d="M184 142 V225
                   M165 183 H203"
                stroke="#c6a674"
                stroke-width="3"
            />

            <path
                d="M165 150 L179 170
                   M203 150 L189 170
                   M165 216 L179 196
                   M203 216 L189 196"
                stroke="#c6a674"
                stroke-width="2"
            />

            <circle
                cx="184" cy="183" r="11"
                fill="url(#bronze)"
                stroke="#e0c598"
            />

        `;

    }


    /* ==============================
       Parmula Shield
    ============================== */

    else if (shield === "parmula") {

        shieldLayer = `

            <path
                d="M157 150 L210 145
                   L216 195 L163 202Z"
                fill="url(#shield-red)"
                stroke="#c6a674"
                stroke-width="4"
            />

            <path
                d="M164 157 L204 153
                   L209 188 L170 194Z"
                fill="none"
                stroke="#c6a674"
                stroke-width="1.5"
            />

            <circle
                cx="187" cy="174" r="10"
                fill="url(#bronze)"
                stroke="#e0c598"
            />

        `;

    }


    /* ==============================
       Manica — Arm Protection
    ============================== */

    if (
        armor === "manica" ||
        armor === "both" ||
        armor === "galerus"
    ) {

        armorLayer += `

            <path
                d="M72 115 L91 126
                   L69 185 L51 177Z"
                fill="url(#bronze)"
                stroke="#dfc291"
                stroke-width="1.5"
            />

            ${[0, 1, 2, 3, 4].map(i => `
                <path
                    d="M${71 - i * 3}
                       ${128 + i * 10}
                       l17 7"
                    stroke="#655037"
                    stroke-width="2"
                />
            `).join("")}

        `;

    }


    /* ==============================
       Ocreae — Leg Protection
    ============================== */

    if (
        armor === "ocreae" ||
        armor === "both"
    ) {

        armorLayer += `

            <path
                d="M92 245 L112 248
                   L104 302 L87 302Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M134 248 L151 245
                   L157 302 L140 302Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M101 252 L95 295
                   M143 252 L150 295"
                stroke="#756044"
                stroke-width="2"
            />

            <path
                d="M91 263 L109 265
                   M89 285 L106 287
                   M136 265 L153 263
                   M139 287 L155 285"
                stroke="#756044"
                stroke-width="2"
            />

        `;

    }


    /* ==============================
       Galerus — Shoulder Protection
    ============================== */

    if (armor === "galerus") {

        armorLayer += `

            <path
                d="M77 132 L69 109
                   L70 79 Q82 71 94 88
                   L100 116Z"
                fill="url(#bronze)"
                stroke="#e0c598"
                stroke-width="2"
            />

            <path
                d="M77 89 L83 119"
                stroke="#756044"
                stroke-width="2"
            />

        `;

    }


    /* ==============================
       Assemble Complete Character
    ============================== */

    $("character-preview").innerHTML = `

        <svg
            viewBox="0 0 240 340"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >

            <!-- Material Gradients -->

            <defs>

                <radialGradient id="arena-bg">
                    <stop
                        offset="0%"
                        stop-color="#59432d"
                    />
                    <stop
                        offset="100%"
                        stop-color="#211a14"
                    />
                </radialGradient>

                <linearGradient id="bronze">
                    <stop
                        offset="0%"
                        stop-color="#e0c598"
                    />
                    <stop
                        offset="50%"
                        stop-color="#89704b"
                    />
                    <stop
                        offset="100%"
                        stop-color="#c6a674"
                    />
                </linearGradient>

                <linearGradient id="skin">
                    <stop
                        offset="0%"
                        stop-color="#c89e77"
                    />
                    <stop
                        offset="100%"
                        stop-color="#93674a"
                    />
                </linearGradient>

                <linearGradient id="steel">
                    <stop
                        offset="0%"
                        stop-color="#e0ded3"
                    />
                    <stop
                        offset="50%"
                        stop-color="#8f8e86"
                    />
                    <stop
                        offset="100%"
                        stop-color="#c3c0b3"
                    />
                </linearGradient>

                <linearGradient id="shield-red">
                    <stop
                        offset="0%"
                        stop-color="#a04c38"
                    />
                    <stop
                        offset="100%"
                        stop-color="#602b21"
                    />
                </linearGradient>

            </defs>


            <!-- Arena Background -->

            <rect
                width="240"
                height="340"
                fill="url(#arena-bg)"
            />

            ${[5, 85, 165].map(x => `

                <path
                    d="M${x} 270 V100
                       Q${x + 35} 20
                       ${x + 70} 100 V270"
                    fill="none"
                    stroke="#b49b70"
                    stroke-width="8"
                    opacity="0.09"
                />

            `).join("")}


            <!-- Ground Shadow -->

            <ellipse
                cx="120" cy="318"
                rx="70" ry="10"
                fill="#110e0a"
                opacity="0.7"
            />


            <!-- Character Legs -->

            <path
                d="M100 193 L91 249
                   L89 304 L76 314
                   L106 315 L116 250
                   L121 220 L133 250
                   L140 315 L169 314
                   L155 304 L151 249
                   L141 193Z"
                fill="url(#skin)"
                stroke="#684832"
                stroke-width="2"
            />


            <!-- Torso and Arms -->

            <path
                d="M99 96 Q76 97 70 120
                   L51 175 Q48 188 60 192
                   Q70 195 75 179
                   L93 140 L98 170
                   L96 190 L145 190
                   L142 170 L147 140
                   L165 181 Q174 197 185 187
                   L169 121 Q162 99 142 96Z"
                fill="url(#skin)"
                stroke="#684832"
                stroke-width="2"
            />


            <!-- Neck -->

            <path
                d="M110 84 V102
                   Q120 113 131 102 V84"
                fill="#ad805d"
            />


            <!-- Head -->

            <ellipse
                cx="120" cy="68"
                rx="22" ry="29"
                fill="url(#skin)"
            />


            <!-- Hair -->

            <path
                d="M99 61 Q94 36 121 36
                   Q146 36 142 62
                   L132 49 L109 49Z"
                fill="#3b291e"
            />


            <!-- Facial Features -->

            <path
                d="M105 67 H114
                   M126 67 H135
                   M114 83 Q120 86 127 83"
                stroke="#65442e"
                stroke-width="2"
                fill="none"
            />

            <path
                d="M120 69 L117 77 L123 77"
                stroke="#93674a"
                stroke-width="1.5"
                fill="none"
            />


            <!-- Muscle Definition -->

            <path
                d="M98 123 Q108 132 120 125
                   Q132 132 142 123
                   M120 131 V169
                   M108 147 H132
                   M109 160 H131"
                stroke="#92674a"
                fill="none"
                stroke-width="2"
            />

            <path
                d="M80 122 L71 155
                   M159 122 L169 155"
                stroke="#92674a"
                stroke-width="2"
                fill="none"
            />


            <!-- Gladiator Clothing -->

            <path
                d="M96 180 H145
                   L157 226 L133 221
                   L120 232 L108 221
                   L84 226Z"
                fill="#843d2d"
                stroke="#c5a06b"
                stroke-width="2"
            />


            <!-- Cloth Folds -->

            <path
                d="M104 192 L98 218
                   M120 193 V224
                   M137 192 L143 218"
                stroke="#54291e"
                stroke-width="2"
            />


            <!-- Belt -->

            <rect
                x="94" y="178"
                width="53" height="13"
                fill="#533824"
                stroke="#b69a68"
            />

            <rect
                x="114" y="178"
                width="13" height="13"
                fill="url(#bronze)"
            />


            <!-- Sandals -->

            <path
                d="M89 300 L106 304
                   M87 307 L105 310
                   M140 304 L155 300
                   M141 310 L160 307"
                stroke="#523724"
                stroke-width="4"
            />

            <path
                d="M77 315 H107
                   M140 315 H170"
                stroke="#523724"
                stroke-width="3"
                stroke-linecap="round"
            />


            <!-- Dynamic Equipment Layers -->

            ${armorLayer}

            ${helmetLayer}

            ${weaponLayer}

            ${shieldLayer}

        </svg>

    `;


    /* Accessible Character Description */

    $("character-preview").setAttribute(

        "aria-label",

        "Gladiator equipped with " +

        Object.entries(loadout).map(

            ([cat, id]) => `${cat}: ${gear[cat][id][0]}`

        ).join(", ")

    );

}


/* ==============================
   Create Interactive Buttons
============================== */

function button(label, selected, action) {

    const b = document.createElement("button");

    b.type = "button";

    b.textContent = label;

    b.classList.toggle("selected", selected);

    b.setAttribute(
        "aria-pressed",
        String(selected)
    );

    b.addEventListener("click", action);

    return b;

}


/* ==============================
   Select Gladiator Class
============================== */

function selectClass(name) {

    currentClass = name;

    loadout = {
        ...classes[name].gear
    };

    render();

}


/* ==============================
   Render Character Builder
============================== */

function render() {

    const preset = classes[currentClass];


    /* Check Historical Preset */

    const matchesPreset = Object.keys(loadout).every(

        cat => loadout[cat] === preset.gear[cat]

    );


    /* Update Live Character Preview */

    renderCharacter();

    $("portrait-name").textContent = matchesPreset

        ? currentClass

        : "Custom Gladiator";

    $("class-description").textContent = matchesPreset

        ? preset.description

        : "A custom fighter equipped with your selected weapons and armor.";


    /* Generate Class Selection Buttons */

    $("class-options").replaceChildren(

        ...Object.keys(classes).map(name =>

            button(
                name,
                name === currentClass,
                () => selectClass(name)
            )

        )

    );


    /* Generate Equipment Category Buttons */

    $("category-options").replaceChildren(

        ...Object.keys(gear).map(name =>

            button(
                name,
                name === category,

                () => {

                    category = name;

                    render();

                }

            )

        )

    );


    /* Generate Equipment Selection Cards */

    $("equipment-options").replaceChildren(

        ...Object.entries(gear[category]).map(([id, item]) => {

            const b = button(

                item[0],

                loadout[category] === id,

                () => {

                    loadout[category] = id;

                    render();

                }

            );

            b.classList.add("equipment-card");

            b.innerHTML = icon(id);

            const label = document.createElement("span");

            label.textContent = item[0];

            b.append(label);

            return b;

        })

    );


    /* Update Equipment Description */

    const item = gear[category][loadout[category]];

    $("item-name").textContent = item[0];

    $("item-description").textContent = item[1];


    /* Update Current Loadout */

    $("loadout").replaceChildren(

        ...Object.entries(loadout).map(([cat, id]) => {

            const div = document.createElement("div");

            div.className = "loadout-item";

            div.innerHTML = `

                ${icon(id)}

                <div>

                    <small>${cat}</small>

                    <strong>
                        ${gear[cat][id][0]}
                    </strong>

                </div>

            `;

            return div;

        })

    );


    /* Update Historical Accuracy Note */

    $("accuracy-note").textContent = matchesPreset

        ? "Historically inspired " + currentClass + " preset."

        : "Custom combination — equipment may not match a documented historical gladiator class.";


    /* Hide Previous Finalized Result */

    $("result").hidden = true;

}


/* ==============================
   Randomize Gladiator
============================== */

$("randomize").addEventListener("click", () => {

    const names = Object.keys(classes);

    currentClass = names[
        Math.floor(Math.random() * names.length)
    ];

    for (const cat of Object.keys(gear)) {

        const ids = Object.keys(gear[cat]);

        loadout[cat] = ids[
            Math.floor(Math.random() * ids.length)
        ];

    }

    render();

});


/* ==============================
   Reset Gladiator
============================== */

$("reset").addEventListener("click", () => {

    $("fighter-name").value = "Maximus";

    category = "Weapon";

    selectClass("Murmillo");

});


/* ==============================
   Name Input
============================== */

$("fighter-name").addEventListener("input", () => {

    $("result").hidden = true;

});


/* ==============================
   Finalize Gladiator
============================== */

$("finish").addEventListener("click", () => {

    const result = $("result");

    const heading = document.createElement("h3");

    const name =
        $("fighter-name").value.trim() ||
        "Unnamed Gladiator";

    heading.textContent =
        name + " — Ready for the Arena";


    /* Determine Character Type */

    const matchesPreset = Object.keys(loadout).every(

        cat => loadout[cat] === classes[currentClass].gear[cat]

    );

    const characterType = matchesPreset

        ? currentClass

        : "Custom Gladiator";


    /* Generate Equipment Summary */

    const p = document.createElement("p");

    p.textContent =

        characterType + " • " +

        Object.entries(loadout).map(

            ([cat, id]) => gear[cat][id][0]

        ).join(" / ");


    /* Display Finalized Character */

    result.replaceChildren(heading, p);

    result.hidden = false;

});


/* ==============================
   Initialize Application
============================== */

render();
