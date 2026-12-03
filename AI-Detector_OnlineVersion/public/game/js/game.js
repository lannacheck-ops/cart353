import { Visitor } from './visitor.js'
import Papa from "https://cdn.jsdelivr.net/npm/papaparse@5.5.3/+esm";

// DATA 
let fakeUsersData = [];
let realUsersData = [];
let fakeSocialMediaUserData = []
let socialMediaUsersData = []

// SENSOR/ARDUINO VALUES
// const socket = io();
let sensorValue = 0;
let temperatureMode = 'hot';

// GAMEPLAYS
let numOfGameplays = 0;
let increment = 0;

const config = {
    type: Phaser.AUTO,

    width: 2000,
    height: 1080,

    backgroundColor: "#202830",
    scale: {
        mode: Phaser.Scale.FIT,       // Scales canvas to fit while maintaining aspect ratio
        autoCenter: Phaser.Scale.CENTER_BOTH // Centers canvas horizontally and vertically
    },

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};
document.fonts.load('24px "Pixelify Sans"').then(() => {
    const game = new Phaser.Game(config);
});

function preload() {
    /**
     * SOUNDS
     */
    this.load.audio('ai_diagnosis_sound', './assets/sounds/ai_diagnosis_sound.wav');
    this.load.audio('button_press', './assets/sounds/button_press.mp3');
    this.load.audio('footsteps', './assets/sounds/footsteps.wav');
    this.load.audio('game_music', './assets/sounds/game_music.wav');
    this.load.audio('human_diagnosis_sound', './assets/sounds/human_diagnosis_sound.mp3');
    this.load.audio('inspection_report_sound', './assets/sounds/inspection_report_sound.wav');
    this.load.audio('click', './assets/sounds/click.wav');
    this.load.audio('breathing', './assets/sounds/breathing.wav');


    /**
     * ID CARD
     */
    this.load.image('id_card', './assets/characters/assets/Id_card.png');
    this.load.image('id_card_profile_frame', './assets/characters/assets/Id_card_profile_frame.png');
    this.load.image('id_nopfp', './assets/characters/assets/nopfp.png');
    /**
     * VISITORS
     */
    /**
     * BACK HAIR
     */
    this.load.image('bob', './assets/characters/back_hair/bob.png');
    this.load.image('bun', './assets/characters/back_hair/bun.png');
    this.load.image('fro', './assets/characters/back_hair/fro.png');
    this.load.image('long_locs', './assets/characters/back_hair/long_locs.png');
    this.load.image('long_wavy', './assets/characters/back_hair/long_wavy.png');
    this.load.image('short_fro', './assets/characters/back_hair/short_fro.png');

    /**
     * BEARD
     */
    this.load.image('big_beard', './assets/characters/beard/big.png');
    this.load.image('french_moustache', './assets/characters/beard/french_moustache.png');
    this.load.image('goatee', './assets/characters/beard/goatee.png');
    this.load.image('moustache_goatee', './assets/characters/beard/moustache_goatee.png');
    this.load.image('moustache', './assets/characters/beard/moustache.png');

    /**
     * BODY
     */
    this.load.image('broad', './assets/characters/body/broad.png');
    this.load.image('original', './assets/characters/body/default.png');
    this.load.image('hourglass', './assets/characters/body/hourglass.png');

    /**
     * BROWS
     */
    this.load.image('angry', './assets/characters/brows/angry.png');
    this.load.image('medium', './assets/characters/brows/default.png');
    this.load.image('happy', './assets/characters/brows/happy.png');
    this.load.image('dere', './assets/characters/brows/neutral.png');
    this.load.image('thick', './assets/characters/brows/thick.png');

    /**
     * EYES
     */
    this.load.image('closed', './assets/characters/eyes/closed.png');
    this.load.image('default', './assets/characters/eyes/default.png');
    this.load.image('downturned', './assets/characters/eyes/downturned.png');
    this.load.image('nerd', './assets/characters/eyes/nerd.png');
    this.load.image('round', './assets/characters/eyes/round.png');
    this.load.image('slanted', './assets/characters/eyes/slanted.png');
    this.load.image('tired', './assets/characters/eyes/tired.png');

    /**
     * FRONT HAIR
     */
    this.load.image('bald', './assets/characters/front_hair/bald.png');
    this.load.image('balding', './assets/characters/front_hair/balding.png');
    this.load.image('bangs', './assets/characters/front_hair/bangs.png');
    this.load.image('curly_bangs', './assets/characters/front_hair/curly_bangs.png');
    this.load.image('finger_waves', './assets/characters/front_hair/finger_waves.png');
    this.load.image('gel_back', './assets/characters/front_hair/gel_back.png');
    this.load.image('low', './assets/characters/front_hair/low.png');
    this.load.image('mohawk', './assets/characters/front_hair/mohawk.png');
    this.load.image('side_part', './assets/characters/front_hair/side_part.png');
    this.load.image('side_swoop', './assets/characters/front_hair/side_swoop.png');

    /**
     * HEAD
     */
    this.load.image('chad_head', './assets/characters/head/chad.png');
    this.load.image('fat_head', './assets/characters/head/fat.png');
    this.load.image('oval_head', './assets/characters/head/oval.png');
    this.load.image('round_head', './assets/characters/head/round.png');

    /**
     * MOUTH
     */
    this.load.image('big_smile', './assets/characters/mouth/big_smile.png');
    this.load.image('mid_lips', './assets/characters/mouth/default.png');
    this.load.image('smile_lips', './assets/characters/mouth/smile.png');
    this.load.image('thick_lips', './assets/characters/mouth/thick.png');
    this.load.image('thin_lips', './assets/characters/mouth/thin.png');

    /**
     * NOSE
     */
    this.load.image('big_nose', './assets/characters/nose/big.png');
    this.load.image('default_nose', './assets/characters/nose/default.png');
    this.load.image('long_nose', './assets/characters/nose/long.png');
    this.load.image('small_nose', './assets/characters/nose/small.png');

    /**
     * SCENE
     */
    this.load.image('bg', './assets/scene/Nightmare_office_bg.png');
    this.load.image('window', './assets/scene/Nightmare_office_window.png');
    this.load.image('reflection', './assets/scene/Nightmare_office_reflection.png');
    this.load.image('hotButtonPressed', './assets/scene/hot_button_pressed.png');
    this.load.image('hotButtonUnpressed', './assets/scene/hot_button_unpressed.png');
    this.load.image('coldButtonPressed', './assets/scene/cold_button_pressed.png');
    this.load.image('coldButtonUnpressed', './assets/scene/cold_button_unpressed.png');

    this.load.image('roomOpen', './assets/scene/room_open.png');
    this.load.image('roomBusy', './assets/scene/room_busy.png');

    /**
     * DATA
     */
    this.load.text("socialMediaData", "./data/SocialMediaUsersDataset.csv");
    this.load.text("fakeUserData", "./data/fake_socialmedia_account_detection_data/fake_users.csv");
    this.load.text("realUserData", "./data/fake_socialmedia_account_detection_data/real_users.csv");
    this.load.text("fakeSocialMediaUserData", "./data/fake_socialmedia_account_detection_data/fake_social_media.csv");
    this.load.text("socialMediaUsersData", "./data/SocialMediaUsersDataset.csv");

    /**
     * MENU ICONS
     */
    // DIAGNOSIS
    this.load.image("aiLikely", "./assets/diagnosisIcons/diagnosis/ai_likely.png");
    this.load.image("ai", "./assets/diagnosisIcons/diagnosis/ai.png");
    this.load.image("human", "./assets/diagnosisIcons/diagnosis/human.png");

    // TABS
    this.load.image("thermometer", "./assets/diagnosisIcons/tabs/thermometer.png");
    this.load.image("tab_id_card", "./assets/diagnosisIcons/tabs/tab_id_card.png");

    // TEMPERATURE
    this.load.image("redBody", "./assets/diagnosisIcons/temperature/red_body.png");
    this.load.image("redFace", "./assets/diagnosisIcons/temperature/red_face.png");
    this.load.image("blueBody", "./assets/diagnosisIcons/temperature/blue_body.png");
    this.load.image("blueFace", "./assets/diagnosisIcons/temperature/blue_face.png");
    this.load.image("neutral", "./assets/diagnosisIcons/temperature/neutral.png");
    this.load.image("normalBreathing", "./assets/diagnosisIcons/temperature/normal_breathing.png");
    this.load.image("fastBreathing", "./assets/diagnosisIcons/temperature/fast_breathing.png");


    // ID
    //PICTURES
    this.load.image("available", "./assets/diagnosisIcons/ID/available.png");
    this.load.image("unavailable", "./assets/diagnosisIcons/ID/unavailable.png");
    this.load.image("mismatched", "./assets/diagnosisIcons/ID/mismatched.png");
    // NAME
    this.load.image("normalName", "./assets/diagnosisIcons/ID/normal_name.png");
    this.load.image("lowercaseName", "./assets/diagnosisIcons/ID/lowercase_name.png");
    this.load.image("noName", "./assets/diagnosisIcons/ID/no_name.png");
    // DISTRICT
    this.load.image("DistrictI", "./assets/diagnosisIcons/ID/districtI.png");
    this.load.image("DistrictF", "./assets/diagnosisIcons/ID/districtF.png");
    this.load.image("DistrictT", "./assets/diagnosisIcons/ID/districtT.png");

}
/**
 * VISITORS VARIABLES
 */
let visitors = [];
let activeVisitor;
let visitorImageAssets = {
    Female: {
        eyes: ['closed', 'default', 'downturned', 'nerd', 'round', 'slanted', 'tired'],
        brows: ['angry', 'medium', 'happy', 'dere', 'thick'],
        body: ['original', 'hourglass'],
        back_hair: ['bob', 'bun', 'fro', 'long_locs', 'long_wavy', 'short_fro'],
        front_hair: ['bangs', 'curly_bangs', 'finger_waves', 'side_swoop'],
        head: ['fat_head', 'oval_head', 'round_head'],
        mouth: ['big_smile', 'mid_lips', 'smile_lips', 'thick_lips', 'thin_lips'],
        nose: ['big_nose', 'default_nose', 'long_nose', 'small_nose'],
    },
    Male: {
        eyes: ['closed', 'default', 'downturned', 'nerd', 'round', 'slanted', 'tired'],
        brows: ['angry', 'medium', 'happy', 'dere', 'thick'],
        body: ['original', 'broad'],
        hair: ['bald', 'balding', 'gel_back', 'low', 'mohawk', 'side_part'],
        head: ['chad_head', 'fat_head', 'oval_head', 'round_head'],
        mouth: ['big_smile', 'mid_lips', 'smile_lips', 'thick_lips', 'thin_lips'],
        nose: ['big_nose', 'default_nose', 'long_nose', 'small_nose'],
        beard: ['big_beard', 'french_moustache', 'goatee', 'moustache_goatee', 'moustache']
    }
}
let visitorIndex;
let visitorLimit = 0;

/**
 * AI VISITOR VARIABLES
 */
let numOfAIVisitors;
let numOfAIVisitorsLimit;
let aiVisitors = [];
/**
 * VISITOR ANIMATION VARIABLES
 */
let visitorTargetPosX;
/**
 * KEYBOARD KEYS
 */
let enterKey;
let diagnosisKey;

/**
 * ID
 */
let IDkey;
let IDActive = false;
/**
 * MENU VARIABLES
 */
let diagnosisButtons = [];
const diagnosisOptions = [
    // TEMPERATURE
    {
        id: "temperature",
        title: "Temperature",
        icon: "thermometer",
        columns: [
            {
                id: "highTemperature",
                title: "High Temperature Reactions",

                options: [
                    {
                        id: "redBody",
                        label: "Red Body",
                        image: "redBody"
                    },
                    {
                        id: "redFace",
                        label: "Red Face",
                        image: "redFace"
                    },
                    {
                        id: "noResponse",
                        label: "No Response",
                        image: "neutral"
                    }
                ]
            },

            {
                id: "lowTemperature",
                title: "Low Temperature Reactions",

                options: [
                    {
                        id: "blueBody",
                        label: "Blue Body",
                        image: "blueBody"
                    },
                    {
                        id: "blueFace",
                        label: "Blue Face",
                        image: "blueFace"
                    },
                    {
                        id: "noResponse",
                        label: "No Response",
                        image: "neutral"
                    }
                ]
            },

            {
                id: "normalTemperature",
                title: "Normal Temperature Reactions",

                options: [
                    {
                        id: "normalBreathing",
                        label: "Normal Breathing",
                        image: "normalBreathing"
                    },
                    {
                        id: "fastBreathing",
                        label: "Fast Breathing",
                        image: "fastBreathing"
                    },
                    {
                        id: "noResponse",
                        label: "No Response",
                        image: "neutral"
                    }
                ]
            }
        ]

    },
    // ID
    {
        id: "idCard",
        title: "ID Card",
        icon: "tab_id_card",
        columns: [
            {
                id: "picture",
                title: "ID Picture",

                options: [
                    {
                        id: "available",
                        label: "Available Photo",
                        image: "available"
                    },
                    {
                        id: "unavailable",
                        label: "Unavailable Photo",
                        image: "unavailable"
                    },
                    {
                        id: "mismatched",
                        label: "Mismatched Photo",
                        image: "mismatched"
                    }
                ]
            },

            {
                id: "name",
                title: "ID Name",

                options: [
                    {
                        id: "normalName",
                        label: "Normal Name",
                        image: "normalName"
                    },
                    {
                        id: "lowercaseName",
                        label: "Lowercase Name",
                        image: "lowercaseName"
                    },
                    {
                        id: "noName",
                        label: "No Name",
                        image: "noName"
                    }
                ]
            },
            {
                id: "district",
                title: "ID District",

                options: [
                    {
                        id: "DistrictI",
                        label: "District I",
                        image: "DistrictI"
                    },
                    {
                        id: "DistrictF",
                        label: "District F",
                        image: "DistrictF"
                    },
                    {
                        id: "DistrictT",
                        label: "District T",
                        image: "DistrictT"
                    }
                ]
            }
        ]
    }
];
let diagnosisMenu;
let menuOpen = false;
let currentCategory = "temperature";
let diagnosisGrid;
// INSPECTION REPORT MENU
let inspectionAccuracy = 0;
let inspectionReport;
let nextShiftButton;


let decideButton;
let decisionMenu;
let decideMenuOpen = false;
let isTransitioning = false;

//SCENE 
let hotButton;
let coldButton;
let roomStatus;

//SOUNDS
let buttonPressSound;
let gameMusic;
let humanDiagnosisSound;
let aiDiagnosisSound;
let inspectionReportSound;
let clickSound;

// TUTORIAL 
let tutorialText = [
    {
        heading: 'WELCOME !',
        text: [
            'Thank you for applying as AI Inspector', 'Your job is very important and must be done with care',
            'First we will go over the basics of how to inspect a visitor'
        ]
    },
    {
        heading: 'VISITOR ADMISSION',
        text: [
            "First Press 'ENTER' on your keyboard to admit a visitor"
        ]
    },
    {
        heading: 'INSPECTION',
        text: [
            "Once the visitor stops walking, Press 'D' on your keyboard to look open the DIAGNOSIS MENU ",
            "Once opened, you can log all the visitor's traits by clicking on the reactions images",
            "At the top of the DIAGNOSIS MENU, you will notice two images",
            "A THERMOMETHER AND AN ID CARD",
            "Right now the active diagnosis tab is the temperature reactions. Click on the ID CARD to look at the ID TRAITS.",
            "Now that you have seen the ID TRAITS, open the visitor's ID CARD by Pressing 'I' on the keyboard",
            "It looks like this visitor has a an available profile picture.",
            "Click on the Available image to log the visitor trait",
            "Once you log at least one trait, the decide button appears at the bottom left of the screen",
            "Click the DECIDE button",
            "You are now Prompted to choose if the visitor is an AI or a Human",
            "Your choice is VERY important so take the time to diagnose the vistor properly",
            "As you can see the diagnosis tab is seperated into three rows:",
            "The Top row shows Human Traits",
            "The Middle row shows AI-likely Traits",
            "And the Last row shows 100% AI Traits",
            "If a visitor displays any AI traits you MUST NOT LET THEM INTO THE CAMP",
        ]
    },
    {
        heading: "DON'T BE FOOLED",
        text: [
            "The choices may seem obvious on the surface but be sure to log each trait before making your final decision; some AIs blend in better than others",
            "Believe in your instincts inspector, I trust you will do your job well"
        ]
    }
]

function create() {
    /**
     * SOUNDS
     */
    gameMusic = this.sound.add('game_music', {
        volume: 0.2,
        loop: true,
        rate: 1
    });
    buttonPressSound = this.sound.add('button_press', {
        volume: 0.6,
        loop: false,
        rate: 1
    });
    humanDiagnosisSound = this.sound.add('human_diagnosis_sound', {
        volume: 1,
        loop: false,
        rate: 1
    });
    aiDiagnosisSound = this.sound.add('ai_diagnosis_sound', {
        volume: 1,
        loop: false,
        rate: 1
    });
    inspectionReportSound = this.sound.add('inspection_report_sound', {
        volume: 0.2,
        loop: false,
        rate: 1
    })
    clickSound = this.sound.add('click', {
        volume: 1,
        loop: false,
        rate: 1
    })
    gameMusic.play();
    this.textures.each((texture) => {
        texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
    });
    // KEYBOARD KEYS
    enterKey = this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.ENTER
    );


    // CONVERT FAKE SOCIAL MEDIA DATASET TO JSON
    fakeSocialMediaUserData = convertCSVToJSON.call(this, "fakeSocialMediaUserData")

    // CONVERT FAKE ACCOUNT DETECTION DATASET TO JSON
    fakeUsersData = convertCSVToJSON.call(this, "fakeUserData");

    //Remove all the null screen_names from the fakeusersdataset
    for (let fakeUser of fakeUsersData) {
        if (fakeUser.screen_name == null || fakeUser.screen_name == '') {
            fakeUsersData.splice(fakeUsersData.indexOf(fakeUser), 1);
        }
    }

    // CONVERT REAL ACCOUNT DETECTION DATASET TO JSON
    realUsersData = convertCSVToJSON.call(this, "realUserData");

    // CONVERT SOCIAL MEDIA ACCOUNTS DATASET TO JSON
    socialMediaUsersData = convertCSVToJSON.call(this, "socialMediaUsersData");

    for (let users of socialMediaUsersData) {
        if (users.Name == null || users.Name == '') {
            socialMediaUsersData.splice(socialMediaUsersData.indexOf(users), 1);
        }
    }
    console.log(socialMediaUsersData);

    // CREATE BACK SCENE
    let backScene = this.add.image(this.scale.width / 2, this.scale.height / 2, 'window').setScale(8);
    backScene.setDepth(0);
    // VISITORS
    // // SET VISITOR LIMIT FOR THE DAY
    // visitorLimit = 5;

    visitorTargetPosX = this.scale.width / 2;
    // NUMBER OF AI VISITORS
    resetVisitorsOfTheDay.call(this);


    console.log(numOfAIVisitors)

    // // CREATE VISITORS FOR THE DAY AND ADD THEM TO AN ARRAY
    // createVisitors.call(this);

    // // SET WHICH VISITORS ARE AI
    // assignAIVisitors();

    // // SET VISITOR TRAITS
    // assignVisitorTraits();

    console.log(visitors);

    diagnosisKey = this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.D
    );
    IDkey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.I);

    // CREATE THE FRONT SCENE
    // this.add.image(this.scale.width / 2, this.scale.height / 2, 'reflection').setScale(8);
    let frontScene = this.add.image(this.scale.width / 2, this.scale.height / 2, 'bg').setScale(8);
    frontScene.setDepth(2);

    hotButton = this.add.image(this.scale.width / 2, this.scale.height / 2, 'hotButtonPressed').setScale(8).setDepth(2);
    coldButton = this.add.image(this.scale.width / 2, this.scale.height / 2, 'coldButtonUnpressed').setScale(8).setDepth(2);
    roomStatus = this.add.image(this.scale.width / 2, this.scale.height / 2, 'roomOpen').setScale(8).setDepth(2);


    // LISTEN FOR ARDUINO SENSOR VALUES
    // socket.on("sensorValue", (value) => {
    //     sensorValue = value;
    // });
    // LISTEN FOR ARDUINO SENSOR VALUES
    // socket.on("buttonPressed", (value) => {
    //     buttonPressSound.play();
    //     temperatureMode = value;
    // });


    // MENU
    createDiagnosisMenu.call(this)
    // TABS
    createDiagnosisTabs.call(this);
    // DECIDE BUTTON
    createDecideButton.call(this);
    // DECISION MENU
    createDecisionMenu.call(this);

    this.children.list.forEach(child => {
        if (child instanceof Phaser.GameObjects.Text) {
            child.setFontFamily('"Pixelify Sans"');
        }
    });

}
//RESET AI VISITORS FOR THE DAY
function resetVisitorsOfTheDay() {
    if (numOfGameplays % 2 == 0) {
        increment += 1;
        visitorLimit += increment;
    }

    numOfAIVisitorsLimit = visitorLimit - 2;
    // RANDOMIZES NUMBER OF AI VISITORS SO ITS NOT EXACTLY PROPORTIONAL TO THE AMT OF VISITORS
    numOfAIVisitors = Math.floor(Math.random() * numOfAIVisitorsLimit) + 1;
    visitors.forEach((visitor) => {
        visitor.destroy();
    });
    // CREATE VISITORS FOR THE DAY AND ADD THEM TO AN ARRAY
    createVisitors.call(this);
}

// CREATE THE NUMBER OF VISITORS FOR THE DAY AND ADD THEM TO AN ARRAY
function createVisitors() {
    visitors = [];
    // WHAT VISITOR NUMBER ARE WE AT
    visitorIndex = 0;
    let previousSocialMediaData = []
    for (let i = 0; i < visitorLimit; i++) {
        let randomUserData = socialMediaUsersData[Math.floor(Math.random() * socialMediaUsersData.length)];

        while (previousSocialMediaData.includes(randomUserData)) {
            randomUserData = socialMediaUsersData[Math.floor(Math.random() * socialMediaUsersData.length)];
        }
        let gender = randomUserData.Gender;
        // SEND IMAGE ASSETS DATA BASED ON RANDOM USER DATA'S GENDER
        let imageAssets = visitorImageAssets[gender]

        // PUSH NEW VISITOR CLASS TO VISITOR ARRAY
        visitors.push(new Visitor(this, randomUserData, imageAssets, 0, this.scale.height / 1.5));

        previousSocialMediaData.push(randomUserData);
    }

    // SET WHICH VISITORS ARE AI
    assignAIVisitors();

    // SET VISITOR TRAITS
    assignVisitorTraits();

    console.log(visitors);
}



// ASSIGN WHICH VISITORS ARE AI AND THEIR TRAITS
function assignAIVisitors() {
    // REPEAT THE LOOP FOR THE SET AMT OF AI VISITORS FOR THE DAY
    for (let i = 0; i < numOfAIVisitors; i++) {
        // INITIALLY SET A RANDOM INDEX OF AN AI VISITOR
        let randomAiVisitor = visitors[Math.floor(Math.random() * visitors.length)];
        // IF THAT INDEX IS ALREADY AN AI CHOOSE ANOTHER RANDOM INDEX
        while (randomAiVisitor.isAi == true) {
            randomAiVisitor = visitors[Math.floor(Math.random() * visitors.length)];
        }
        randomAiVisitor.isAi = true;
        aiVisitors.push(randomAiVisitor);
    }
}

// ASSIGN VISITOR TRAITS 
function assignVisitorTraits() {
    // SET UP AI VISITOR TRAITS 
    for (let aiVisitor of aiVisitors) {
        let randomFakeData = fakeSocialMediaUserData[Math.floor(Math.random() * fakeSocialMediaUserData.length)];

        while (randomFakeData.has_profile_pic == 1) {
            randomFakeData = fakeSocialMediaUserData[Math.floor(Math.random() * fakeSocialMediaUserData.length)];
        }
        // TEMPERATURE DATA VARIABLES
        aiVisitor.data.highTemperature = randomFakeData.follow_unfollow_rate;
        aiVisitor.data.lowTemperature = randomFakeData.account_age_days;
        aiVisitor.data.normalTemperature = randomFakeData.generic_comment_rate;
        // ID CARD VARIABLES
        //ID NAME
        // aiVisitor.data.usernameRandom = randomFakeData.has_profile_pic;
        aiVisitor.data.susLinks = randomFakeData.suspicious_links_in_bio;
        //ID DISTRICT
        aiVisitor.data.platform = randomFakeData.platform;
        // HIGH TEMPERATURE TRAIT
        if (aiVisitor.data.highTemperature > 300) {
            aiVisitor.traits.idCard.picture = diagnosisOptions[1].columns[0].options[2].id;
            aiVisitor.traits.temperature.highTemperature = diagnosisOptions[0].columns[0].options[2].id
        }
        else {
            aiVisitor.traits.idCard.picture = diagnosisOptions[1].columns[0].options[1].id;
            aiVisitor.traits.temperature.highTemperature = diagnosisOptions[0].columns[0].options[1].id
        }
        //  LOW TEMPERATURE TRAIT
        if (aiVisitor.data.lowTemperature < 100) {
            aiVisitor.traits.temperature.lowTemperature = diagnosisOptions[0].columns[1].options[2].id;
        }
        else {
            aiVisitor.traits.temperature.lowTemperature = diagnosisOptions[0].columns[1].options[1].id;
        }
        // NORMAL TEMPERATURE TRAIT
        if (aiVisitor.data.normalTemperature > 90) {
            aiVisitor.traits.temperature.normalTemperature = diagnosisOptions[0].columns[2].options[2].id;
        }
        else {
            aiVisitor.traits.temperature.normalTemperature = diagnosisOptions[0].columns[2].options[1].id;
        }
        // ID NAME
        if (aiVisitor.data.susLinks == 1) {
            aiVisitor.traits.idCard.name = diagnosisOptions[1].columns[1].options[2].id
            aiVisitor.name = '--NO NAME--';
        }
        else {
            aiVisitor.traits.idCard.name = diagnosisOptions[1].columns[1].options[1].id
            aiVisitor.name = fakeUsersData[Math.floor(Math.random() * fakeUsersData.length)].screen_name;
        }
        // ID DISTRICT
        if (aiVisitor.data.platform == "Twitter") {
            aiVisitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[2].id
        }
        else if (aiVisitor.data.platform == "Facebook") {
            aiVisitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[1].id
        }
        else if (aiVisitor.data.platform == "Instagram") {
            aiVisitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[0].id
        }

    }
    // SET UP HUMAN VISITOR TRAITS
    for (let visitor of visitors) {
        // SET UP HUMAN VISITOR TRAITS SPECIFICALLY
        if (!visitor.isAi) {
            let randomFakeData = fakeSocialMediaUserData[Math.floor(Math.random() * fakeSocialMediaUserData.length)];

            while (randomFakeData.has_profile_pic == 0) {
                randomFakeData = fakeSocialMediaUserData[Math.floor(Math.random() * fakeSocialMediaUserData.length)];
            }


            // TEMPERATURE DATA VARIABLES
            visitor.data.highTemperature = randomFakeData.follow_unfollow_rate;
            visitor.data.lowTemperature = randomFakeData.account_age_days;
            visitor.data.normalTemperature = randomFakeData.generic_comment_rate;
            // ID CARD VARIABLES
            //ID PIC
            // visitor.data.usernameRandom = randomFakeData.has_profile_pic;
            visitor.data.susLinks = randomFakeData.suspicious_links_in_bio;
            //ID DISTRICT
            visitor.data.platform = randomFakeData.platform;
            // HIGH TEMPERATURE TRAIT & ID PIC DATA
            if (visitor.data.highTemperature > 260) {
                visitor.traits.idCard.picture = diagnosisOptions[1].columns[0].options[1].id;

                visitor.traits.temperature.highTemperature = diagnosisOptions[0].columns[0].options[1].id
            }
            else {
                visitor.traits.idCard.picture = diagnosisOptions[1].columns[0].options[0].id;

                visitor.traits.temperature.highTemperature = diagnosisOptions[0].columns[0].options[0].id
            }
            //  LOW TEMPERATURE TRAIT
            if (visitor.data.lowTemperature < 500) {
                visitor.traits.temperature.lowTemperature = diagnosisOptions[0].columns[1].options[1].id;
            }
            else {
                visitor.traits.temperature.lowTemperature = diagnosisOptions[0].columns[1].options[0].id;
            }
            // NORMAL TEMPERATURE TRAIT
            if (visitor.data.normalTemperature > 70) {
                visitor.traits.temperature.normalTemperature = diagnosisOptions[0].columns[2].options[1].id;
            }
            else {
                visitor.traits.temperature.normalTemperature = diagnosisOptions[0].columns[2].options[0].id;
            }
            // ID NAME
            if (visitor.data.susLinks == 0) {
                visitor.traits.idCard.name = diagnosisOptions[1].columns[1].options[0].id

            }
            else {
                visitor.traits.idCard.name = diagnosisOptions[1].columns[1].options[1].id
                visitor.name = fakeUsersData[Math.floor(Math.random() * fakeUsersData.length)].screen_name
            }
            // ID DISTRICT
            if (visitor.data.platform == "Twitter") {
                visitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[2].id
            }
            else if (visitor.data.platform == "Facebook") {
                visitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[1].id
            }
            else if (visitor.data.platform == "Instagram") {
                visitor.traits.idCard.district = diagnosisOptions[1].columns[2].options[0].id
            }
        }

        // SET ID PROFILE IMAGES FOR ALL VISITORS(BOTH AI AND HUMAN)
        visitor.setIDPicture();
        // SET ID TEXT INFO FOR ALL VISITORS
        visitor.setIDInfo();
    }
}

// CONVERT CSV DATA TO JSON
function convertCSVToJSON(csvFile) {
    let csvText = this.cache.text.get(csvFile);
    let result = Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true
    });
    return result.data;
}

function createDecideButton() {

    decideButton = this.add.container(60, 950);

    let background = this.add.rectangle(
        0,
        0,
        180,
        65,
        0xffffff
    );

    background.setOrigin(0, 0);

    background.setInteractive({
        useHandCursor: true
    });

    let text = this.add.text(
        90,
        32,
        "DECIDE",
        {
            fontSize: "28px",
            color: "#000000",
            fontStyle: "bold",
            fontFamily: '"Pixelify Sans"'
        }
    ).setOrigin(0.5);

    background.on("pointerdown", () => {
        buttonPressSound.play();
        openDecisionMenu.call(this);

    });

    decideButton.add([background, text]);

    // Keep the button above the rest of the game
    decideButton.setDepth(1000);

    // Keep it fixed to the screen
    decideButton.setScrollFactor(0);

    // Initially hidden
    decideButton.setVisible(false);

}
function createDecisionMenu() {

    decisionMenu = this.add.container(60, 750);

    let background = this.add.rectangle(
        0,
        0,
        300,
        180,
        0x24202b
    );

    background.setOrigin(0, 0);

    let title = this.add.text(
        20,
        15,
        "CHOOSE CHARACTER TYPE",
        {
            fontSize: "18px",
            color: "#ffffff",
            fontStyle: "bold",
            fontFamily: '"Pixelify Sans"'
        }
    );

    // HUMAN BUTTON
    let humanButton = this.add.rectangle(
        150,
        75,
        240,
        45,
        0xffffff
    );

    humanButton.setInteractive({
        useHandCursor: true
    });

    let humanText = this.add.text(
        150,
        75,
        "HUMAN",
        {
            fontSize: "20px",
            color: "#000000",
            fontFamily: '"Pixelify Sans"'
        }
    ).setOrigin(0.5);

    // AI BUTTON
    let aiButton = this.add.rectangle(
        150,
        135,
        240,
        45,
        0xffffff
    );

    aiButton.setInteractive({
        useHandCursor: true
    });

    let aiText = this.add.text(
        150,
        135,
        "AI",
        {
            fontSize: "20px",
            color: "#000000",
            fontFamily: '"Pixelify Sans"'
        }
    ).setOrigin(0.5);

    // Button interactions

    humanButton.on("pointerdown", () => {
        humanDiagnosisSound.play();
        decideVisitorType.call(this, false);


    });

    aiButton.on("pointerdown", () => {
        aiDiagnosisSound.play();
        decideVisitorType.call(this, true);

    });

    decisionMenu.add([
        background,
        title,
        humanButton,
        humanText,
        aiButton,
        aiText
    ]);

    decisionMenu.setDepth(1001);

    decisionMenu.setScrollFactor(0);

    decisionMenu.setVisible(false);

}
function openDecisionMenu() {

    if (isTransitioning) return;
    decideMenuOpen = !decideMenuOpen;
    if (decideMenuOpen) {
        decisionMenu.setVisible(decideMenuOpen);

        this.tweens.add({
            targets: decisionMenu,
            alpha: 1,
            duration: 200,
            ease: "Sine.easeOut"
        });
    }
    else {
        decisionMenu.setVisible(decideMenuOpen);

        this.tweens.add({
            targets: decisionMenu,
            alpha: 0,
            duration: 200,
            ease: "Sine.easeOut"
        });
    }


}
function decideVisitorType(AiDiagnosis) {
    if (isTransitioning || typeof activeVisitor == 'undefined') return;
    // toggleDiagnosisMenu();
    isTransitioning = true;
    // Close the menu if it is open
    if (menuOpen) {
        toggleDiagnosisMenu.call(this);
    }
    if (IDActive) {
        toggleIDMenu.call(this);
    }

    // Save the character's classification
    activeVisitor.AiDiagnosis = AiDiagnosis;

    // Hide the decision menu
    decisionMenu.setVisible(false);

    // Hide the decide button
    decideButton.setVisible(false);

    // Determine where the character should move
    let targetX;

    if (AiDiagnosis === true) {

        // Return to original position
        targetX = activeVisitor.initialX;

    } else {

        // Move beyond the right edge of the canvas
        targetX = this.scale.width;
        // +
        //     activeVisitor.sprite.displayWidth / 2
    }

    // Move the character
    moveVisitor.call(this, targetX);


}


function moveVisitor(targetX) {

    let visitor = activeVisitor;
    visitor.stopBreathing();
    // Stop any previous movement tween
    if (visitor.movementTween) {
        visitor.movementTween.stop();
    }

    // Calculate duration based on distance
    let distance = Math.abs(targetX - visitor.sprite.x);

    let duration = distance / 300 * 1000;

    visitor.movementTween = this.tweens.add({

        targets: visitor.sprite,

        x: targetX,

        duration: duration,

        ease: "Linear",

        onComplete: () => {
            visitor.stopBobbing();

            // Move to the next character after animation
            changeactiveVisitor.call(this);

        }

    });
    visitor.resumeBobbing();

}
function endOfDayReport() {
    let numOfAccurateDiagnosis = 0;
    for (let visitor of visitors) {
        if (visitor.AiDiagnosis == visitor.isAi) {
            numOfAccurateDiagnosis += 1;
        }
    }
    inspectionAccuracy = Math.round(numOfAccurateDiagnosis / visitors.length * 100);

    createEndOfDayReport.call(this)
}

function createEndOfDayReport() {
    inspectionReportSound.play();
    inspectionReport = this.add.container(this.scale.width / 2, this.scale.height);
    let background = this.add.rectangle(
        0, 0,
        600, 950,
        0x24202b
    );
    background.setOrigin(0.5, 0.5);
    inspectionReport.add(background);
    let title = this.add.text(
        0, -background.height / 2 + 10,
        "INSPECTION REPORT",
        {
            fontSize: "48px",
            color: "#ffffff",
            fontStyle: "bold",
            fontFamily: '"Pixelify Sans"'
        }
    );
    title.setOrigin(0.5, 0).setAlign('center');
    inspectionReport.add(title);

    inspectionReport.add(
        this.add.text(0, 0,
            `INSPECTION ACCURACY: ${inspectionAccuracy} %`,
            {
                fontSize: "50px",
                color: "#8cdcea",
                fontStyle: "bold",
                wordWrap: {
                    width: background.width - 50
                },
                fontFamily: '"Pixelify Sans"'
            }).setOrigin(0.5, 0).setAlign('center')
    );

    nextShiftButton = this.add.container(0, background.height / 2.5);

    let button = this.add.rectangle(
        0,
        0,
        220,
        65,
        0xffffff
    );

    button.setOrigin(0.5, 0.5);

    button.setInteractive({
        useHandCursor: true
    });

    let text = this.add.text(
        0,
        0,
        "NEXT SHIFT",
        {
            fontSize: "28px",
            color: "#000000",
            fontStyle: "bold",
            fontFamily: '"Pixelify Sans"'
        }
    ).setOrigin(0.5).setAlign('center');

    button.on("pointerdown", () => {
        this.tweens.add({
            targets: inspectionReport,
            y: this.scale.height + background.height / 2,
            duration: 400,
            ease: "Cubic.easeOut"
        });
        buttonPressSound.play();
        // ADD TO NUMBER OF GAMEPLAYS
        numOfGameplays += 1;
        resetVisitorsOfTheDay.call(this);
    });

    nextShiftButton.add([
        button,
        text
    ]);


    inspectionReport.add(nextShiftButton);

    // Keep the menu above the rest of the game
    inspectionReport.setDepth(1000);

    //Animate the menu into the scene
    this.tweens.add({
        targets: inspectionReport,
        y: this.scale.height / 2,
        duration: 400,
        ease: "Cubic.easeOut"
    });

}

function changeactiveVisitor() {

    // Deactivate the previous character
    activeVisitor.deactivate();
    roomStatus.setTexture('roomOpen');
    // Move to the next player in the array
    visitorIndex++;
    console.log(visitorIndex);
    console.log(visitors.indexOf(activeVisitor));
    // Set visitor index to null once the max visitor is reached
    if (visitorIndex >= visitors.length) {
        visitorIndex = null;
        endOfDayReport.call(this);
    }

    // // Set the new active player
    // activeVisitor = visitors[visitorIndex];

    // activeVisitor.activate();

    // Update the diagnosis menu
    updateDiagnosisBorders.call(this);

    // Update the DECIDE button
    updateDecideButton();

    isTransitioning = false;

}
/**
 * CREATE DIAGNOSIS MENU
 */
function createDiagnosisMenu() {


    // Create the main menu container.
    // It starts outside the screen on the right.
    diagnosisMenu = this.add.container(2000, 0);

    // Create the menu background
    let background = this.add.rectangle(
        0, 0,
        850, 1080,
        0x24202b
    );

    background.setOrigin(0, 0);

    // Add background to the menu
    diagnosisMenu.add(background);


    // Create the menu title
    let title = this.add.text(
        30, 60,
        "DIAGNOSIS MENU",
        {
            fontSize: "48px",
            color: "#ffffff",
            fontStyle: "bold",
            fontFamily: '"Pixelify Sans"'
        }
    );

    diagnosisMenu.add(title);
    diagnosisMenu.setDepth(900);

    // Create a separate container for diagnosis options.
    // This allows us to replace the options when switching tabs
    // without destroying the background or category icons.
    diagnosisGrid = this.add.container(50, 0);

    diagnosisMenu.add(diagnosisGrid);

    //Display diagnosisIcons
    createDiagnosisIcons.call(this);


    // Create the three category tabs
    createDiagnosisTabs.call(this);


    // Set Temperature as the default category
    currentCategory = "temperature";

    // Display the Temperature diagnosis options initially
    createDiagnosisColumns.call(this);

}
/**
 * CREATE DIAGNOSIS MENU TABS
 */
function createDiagnosisTabs() {

    const tabIcons = [
        {
            id: "temperature",
            image: "thermometer"
        },
        {
            id: "idCard",
            image: "tab_id_card"
        }
    ];

    tabIcons.forEach((tab, index) => {

        let x = 300 + index * 300;

        let icon = this.add.image(
            x,
            170,
            tab.image
        );

        icon.setDisplaySize(120, 80);

        icon.setInteractive({
            useHandCursor: true
        });

        icon.on("pointerdown", () => {
            clickSound.play();
            switchDiagnosisMenu.call(this, tab.id);

        });

        diagnosisMenu.add(icon);

    });

}

/**
 * CREATE DIAGNOSIS MENU TABS
 */
function createDiagnosisIcons() {

    const diagnosisIcons = [
        {
            id: "Human",
            image: "human"
        },
        {
            id: "AI Likely",
            image: "aiLikely"
        },
        {
            id: "AI",
            image: "ai"
        }
    ];

    diagnosisIcons.forEach((diagnosis, index) => {
        let x = 70;
        let y = 400 + index * 200;

        let iconLabel = this.add.text(
            x, y - 21,
            diagnosis.id,
            {
                fontSize: "18px",
                color: "#ffffff",
                fontStyle: "bold",
                fontFamily: '"Pixelify Sans"'
            }
        )

        iconLabel.setOrigin(0.5, 0);

        let icon = this.add.image(
            x,
            y,
            diagnosis.image
        );
        icon.setDisplaySize(90, 90);
        icon.setOrigin(0.5, 0);

        diagnosisMenu.add([icon, iconLabel]);

    });

}

function switchDiagnosisMenu(categoryId) {

    currentCategory = categoryId;

    createDiagnosisColumns.call(this);

}

/**
 * CREATE DIAGNOSIS COLUMNS
 */
function createDiagnosisColumns() {

    // Get the currently selected category
    let category = diagnosisOptions.find(
        item => item.id === currentCategory
    );

    // Clear the previous diagnosis buttons
    diagnosisGrid.removeAll(true);

    // Reset the button references
    diagnosisButtons = [];

    // Loop through the columns belonging to this category
    category.columns.forEach((column, columnIndex) => {

        const columnWidth = 225;
        const startX = 70;
        const startY = 250;

        // Calculate horizontal position
        const columnX = startX + columnIndex * 260;

        // Create column heading
        let heading = this.add.text(
            columnX + (21 * 5.5),
            startY + 30,
            column.title,
            {
                fontSize: "21px",
                color: "#ffffff",
                wordWrap: {
                    width: columnWidth
                },
                fontFamily: '"Pixelify Sans"'
            }
        ).setOrigin(0.5, 0).setAlign('center');
        if (column.title == 'Breathing Reactions') {
            heading.setAlign('justify')
        }
        diagnosisGrid.add(heading);

        // Loop through the diagnosis options in this column
        column.options.forEach((option, optionIndex) => {

            const optionY = startY + 80 + optionIndex * 200;

            createDiagnosisOption.call(
                this,
                column,
                option,
                columnX,
                optionY
            );

        });

    });

    // Restore the active player's selections
    updateDiagnosisBorders.call(this);

}

function createDiagnosisOption(column, option, x, y) {

    // Create a container for the diagnosis option
    let optionContainer = this.add.container(x, y);

    // Diagnosis image
    let image = this.add.image(110, 40, option.image);

    image.setDisplaySize(145, 145);
    image.setOrigin(0.5, 0)

    // Diagnosis label background
    let labelBackground = this.add.rectangle(
        110,
        180,
        180,
        35,
        0x000000
    ).setOrigin(0.5, 0);

    // Diagnosis label
    let label = this.add.text(
        110,
        180 + 18 / 2,
        option.label,
        {
            fontSize: "18px",
            color: "#ffffff",
            fontFamily: '"Pixelify Sans"'
        }
    ).setOrigin(0.5, 0);

    // Selection border
    let border = this.add.rectangle(
        110,
        40,
        140,
        140
    ).setOrigin(0.5, 0);

    border.setStrokeStyle(4, 0xffff00);
    border.setVisible(false);

    diagnosisButtons.push({

        categoryId: currentCategory,

        columnId: column.id,

        diagnosisId: option.id,

        border: border

    });

    // Make the image interactive
    image.setInteractive({
        useHandCursor: true
    });


    // CALL SELECT DIAGNOSIS
    image.on("pointerdown", () => {
        clickSound.play();
        selectDiagnosis.call(
            this,
            column.id,
            option.id
        );

    });

    optionContainer.add([
        image,
        labelBackground,
        label,
        border
    ]);

    diagnosisGrid.add(optionContainer);

    // Store reference to the border for later updates
    option.border = border;

}

function selectDiagnosis(columnId, diagnosisId) {

    if (typeof activeVisitor == 'undefined' || !activeVisitor.ready || isTransitioning) {
        return;
    }

    if (!activeVisitor || isTransitioning) {
        return;
    }

    activeVisitor.userDiagnoses[currentCategory][columnId] = diagnosisId;

    updateDiagnosisBorders.call(this);

    updateDecideButton();

}

function updateDecideButton() {

    // If there is no active player, hide the button
    if (visitors.indexOf(activeVisitor) !== visitorIndex) {
        decideButton.setVisible(false);
        return;
    }

    let hasDiagnosis = false;

    // Loop through all diagnosis categories
    for (let category in activeVisitor.userDiagnoses) {

        // Loop through the diagnoses in each category
        for (let diagnosis in activeVisitor.userDiagnoses[category]) {

            // Check if at least one diagnosis has been selected
            if (activeVisitor.userDiagnoses[category][diagnosis] !== null) {

                hasDiagnosis = true;
                break;

            }
        }

        // No need to check other categories if one was found
        if (hasDiagnosis) {
            break;
        }
    }

    // Show or hide the DECIDE button
    decideButton.setVisible(hasDiagnosis);

}


function updateDiagnosisBorders() {

    diagnosisButtons.forEach(button => {
        if (visitors.indexOf(activeVisitor) == visitorIndex) {
            let selectedDiagnosis =
                activeVisitor.userDiagnoses[button.categoryId][button.columnId];

            button.border.setVisible(
                selectedDiagnosis === button.diagnosisId
            );
        }
        else {
            button.border.setVisible(false);
        }

    });

}

function toggleDiagnosisMenu() {

    menuOpen = !menuOpen;

    if (menuOpen) {

        // Refresh borders for the currently active player
        updateDiagnosisBorders.call(this);

        this.tweens.add({
            targets: diagnosisMenu,
            x: this.scale.width - 850,
            duration: 400,
            ease: "Cubic.easeOut"
        });

    } else {

        this.tweens.add({
            targets: diagnosisMenu,
            x: this.scale.width,
            duration: 400,
            ease: "Cubic.easeIn"
        });

    }

}
function toggleIDMenu() {
    IDActive = !IDActive;
    activeVisitor.callID(IDActive);
}
function update() {

    if (typeof activeVisitor !== 'undefined' && activeVisitor.ready && activeVisitor.isActive) {
        // DIAGNOSIS MENU
        if (Phaser.Input.Keyboard.JustDown(diagnosisKey)) {
            buttonPressSound.play();
            toggleDiagnosisMenu.call(this);

        }
        // ID MENU
        if (Phaser.Input.Keyboard.JustDown(IDkey)) {
            buttonPressSound.play();
            toggleIDMenu.call(this);
        }
    }

    // ACTIVATE THE CURRENT VISITOR
    if (Phaser.Input.Keyboard.JustDown(enterKey)) {
        for (let visitor of visitors) {
            if (visitors.indexOf(visitor) == visitorIndex && !visitor.isActive) {
                buttonPressSound.play();
                roomStatus.setTexture('roomBusy');
                visitor.activate();
                activeVisitor = visitor;

                for (let category in activeVisitor.userDiagnoses) {

                    for (let diagnosis in activeVisitor.userDiagnoses[category]) {

                        activeVisitor.userDiagnoses[category][diagnosis] = null;

                    }

                }
                activeVisitor.bobbing();
                activeVisitor.moveTo(visitorTargetPosX);
                console.log(activeVisitor.userDiagnoses);

            }
        }
    }
    if (typeof activeVisitor !== 'undefined' && activeVisitor.sprite.x >= visitorTargetPosX && !activeVisitor.ready) {
        activeVisitor.stopBobbing();
        console.log(activeVisitor.userDiagnoses[0])
    }

    temperatureReaction();

}

function temperatureReaction() {
    // Normalize the potentiometer value to a range of 0–1
    let amount = sensorValue / 1023;


    // Blend from white (255, 255, 255) to red (255, 0, 0)
    let red = 255;
    let green = Math.round(255 * (1 - amount));
    let blue = Math.round(255 * (1 - amount));

    if (temperatureMode == 'hot') {
        hotButton.setTexture('hotButtonPressed');
        coldButton.setTexture('coldButtonUnpressed')
        red = 255;
        blue = Math.round(255 * (1 - amount));
    }
    else if (temperatureMode == 'cold') {
        coldButton.setTexture('coldButtonPressed')
        hotButton.setTexture('hotButtonUnpressed');
        blue = 255;
        red = Math.round(255 * (1 - amount));
    }
    // Convert RGB to a Phaser colour
    let colour = Phaser.Display.Color.GetColor(red, green, blue);

    // Apply the tint
    if (typeof activeVisitor !== 'undefined') {
        if (activeVisitor.ready) {
            if (amount > 0) {
                if (temperatureMode == 'hot') {
                    if (activeVisitor.traits.temperature.highTemperature == diagnosisOptions[0].columns[0].options[0].id) {
                        activeVisitor.imageContainer.each((child) => {
                            if (child.setTint) {
                                child.setTint(colour);
                            }
                        });
                    }
                    else if (activeVisitor.traits.temperature.highTemperature == diagnosisOptions[0].columns[0].options[1].id) {
                        activeVisitor.imageContainer.each((child) => {
                            if (activeVisitor.images.head.includes(child.texture.key) && child.setTint) {
                                child.setTint(colour);
                            }
                            // SET ALL THE OTHER BODY PARTS TO THEIR REGULAR COLOR
                            else {
                                child.setTint(0xffffff);
                            }
                        });
                    }
                    else {
                        activeVisitor.imageContainer.each((child) => {
                            if (child.setTint) {
                                child.setTint(0xffffff);
                            }
                        });
                    }
                }
                else if (temperatureMode == 'cold') {
                    if (activeVisitor.traits.temperature.lowTemperature == diagnosisOptions[0].columns[1].options[0].id) {
                        activeVisitor.imageContainer.each((child) => {
                            if (child.setTint) {
                                child.setTint(colour);
                            }
                        });
                    }
                    else if (activeVisitor.traits.temperature.lowTemperature == diagnosisOptions[0].columns[1].options[1].id) {
                        activeVisitor.imageContainer.each((child) => {
                            if (activeVisitor.images.head.includes(child.texture.key) && child.setTint) {
                                child.setTint(colour);
                            }
                            // SET ALL THE OTHER BODY PARTS TO THEIR REGULAR COLOR
                            else {
                                child.setTint(0xffffff);
                            }
                        });
                    }
                    else {
                        activeVisitor.imageContainer.each((child) => {
                            if (child.setTint) {
                                child.setTint(0xffffff);
                            }
                        });
                    }
                }
            }
            else {
                activeVisitor.breathing(diagnosisOptions[0].columns[2]);
            }

        }
        else {
            activeVisitor.imageContainer.each((child) => {
                if (child.setTint) {
                    child.setTint(0xffffff);
                }
            });
        }
    }

}