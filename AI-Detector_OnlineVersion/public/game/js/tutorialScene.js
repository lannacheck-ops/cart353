import { Visitor } from './visitor.js'
import Papa from "https://cdn.jsdelivr.net/npm/papaparse@5.5.3/+esm";


export default class TutorialScene extends Phaser.Scene {

    constructor() {
        super("TutorialScene");
        //UI
        this.menuButton;

        // DATA 
        this.fakeUsersData = [];
        this.realUsersData = [];
        this.fakeSocialMediaUserData = []
        this.socialMediaUsersData = []

        // SENSOR/ARDUINO VALUES
        // const socket = io();
        this.sensorValue = 0;
        this.temperatureMode = 'hot';

        // GAMEPLAYS
        this.numOfGameplays = 0;
        this.increment = 0;

        /**
         * this.visitors VARIABLES
         */
        this.visitors = [];
        this.activeVisitor;
        this.visitorImageAssets = {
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
        this.visitorIndex;
        this.visitorLimit = 0;

        /**
         * AI VISITOR VARIABLES
         */
        this.numOfAIVisitors;
        this.numOfAIVisitorsLimit;
        this.aiVisitors = [];
        /**
         * VISITOR ANIMATION VARIABLES
         */
        this.visitorTargetPosX;
        /**
         * KEYBOARD KEYS
         */
        this.enterKey;
        this.diagnosisKey;

        /**
         * ID
         */
        this.IDkey;
        this.IDActive = false;
        /**
         * MENU VARIABLES
         */
        this.diagnosisButtons = [];
        this.diagnosisOptions = [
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
        this.diagnosisMenu;
        this.menuOpen = false;
        this.currentCategory = "temperature";
        this.diagnosisGrid;
        // INSPECTION REPORT MENU
        this.inspectionAccuracy = 0;
        this.inspectionReport;
        this.nextShiftButton;


        this.decideButton;
        this.decisionMenu;
        this.decideMenuOpen = false;
        this.isTransitioning = false;

        //SCENE 
        this.hotButton;
        this.coldButton;
        this.roomStatus;

        //SOUNDS
        this.buttonPressSound;
        this.gameMusic;
        this.humanDiagnosisSound;
        this.aiDiagnosisSound;
        this.inspectionReportSound;
        this.clickSound;

        this.tutorialText = [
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

    }
    /**
     * PRELOAD
     */
    preload() {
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
         * this.visitors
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
        this.load.text("this.fakeSocialMediaUserData", "./data/fake_socialmedia_account_detection_data/fake_social_media.csv");
        this.load.text("this.socialMediaUsersData", "./data/SocialMediaUsersDataset.csv");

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

        // UI
        this.load.image("menu", "./assets/UI/icon_menu.png");
    }

    /**
     * CREATE
     */
    create() {
        /**
         * SOUNDS
         */
        this.gameMusic = this.sound.add('game_music', {
            volume: 0.2,
            loop: true,
            rate: 1
        });
        this.buttonPressSound = this.sound.add('button_press', {
            volume: 0.6,
            loop: false,
            rate: 1
        });
        this.humanDiagnosisSound = this.sound.add('human_diagnosis_sound', {
            volume: 1,
            loop: false,
            rate: 1
        });
        this.aiDiagnosisSound = this.sound.add('ai_diagnosis_sound', {
            volume: 1,
            loop: false,
            rate: 1
        });
        this.inspectionReportSound = this.sound.add('inspection_report_sound', {
            volume: 0.2,
            loop: false,
            rate: 1
        })
        this.clickSound = this.sound.add('click', {
            volume: 1,
            loop: false,
            rate: 1
        })

        this.textures.each((texture) => {
            texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
        });
        // KEYBOARD KEYS
        this.enterKey = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.ENTER
        );


        // CONVERT FAKE SOCIAL MEDIA DATASET TO JSON
        this.fakeSocialMediaUserData = this.convertCSVToJSON.call(this, "this.fakeSocialMediaUserData")

        // CONVERT FAKE ACCOUNT DETECTION DATASET TO JSON
        this.fakeUsersData = this.convertCSVToJSON.call(this, "fakeUserData");

        //Remove all the null screen_names from the fakeusersdataset
        for (let fakeUser of this.fakeUsersData) {
            if (fakeUser.screen_name == null || fakeUser.screen_name == '') {
                this.fakeUsersData.splice(this.fakeUsersData.indexOf(fakeUser), 1);
            }
        }

        // CONVERT REAL ACCOUNT DETECTION DATASET TO JSON
        this.realUsersData = this.convertCSVToJSON.call(this, "realUserData");

        // CONVERT SOCIAL MEDIA ACCOUNTS DATASET TO JSON
        this.socialMediaUsersData = this.convertCSVToJSON.call(this, "this.socialMediaUsersData");

        for (let users of this.socialMediaUsersData) {
            if (users.Name == null || users.Name == '') {
                this.socialMediaUsersData.splice(this.socialMediaUsersData.indexOf(users), 1);
            }
        }
        console.log(this.socialMediaUsersData);

        // CREATE BACK SCENE
        let backScene = this.add.image(this.scale.width / 2, this.scale.height / 2, 'window').setScale(8);
        backScene.setDepth(0);
        // this.visitors
        // // SET VISITOR LIMIT FOR THE DAY
        // this.visitorLimit = 5;

        this.visitorTargetPosX = this.scale.width / 2;
        // NUMBER OF AI this.visitors
        this.resetVisitorsOfTheDay.call(this);


        console.log(this.visitorLimit)

        // // CREATE this.visitors FOR THE DAY AND ADD THEM TO AN ARRAY
        // this.createVisitors.call(this);

        // // SET WHICH this.visitors ARE AI
        // this.assignAIVisitors();

        // // SET VISITOR TRAITS
        // this.assignVisitorTraits();

        console.log(this.visitors);

        this.diagnosisKey = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.D
        );
        this.IDkey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.I);

        // CREATE THE FRONT SCENE
        let frontScene = this.add.image(this.scale.width / 2, this.scale.height / 2, 'bg').setScale(8);
        frontScene.setDepth(2);

        this.hotButton = this.add.image(this.scale.width / 2, this.scale.height / 2, 'hotButtonPressed').setScale(8).setDepth(2);
        this.coldButton = this.add.image(this.scale.width / 2, this.scale.height / 2, 'coldButtonUnpressed').setScale(8).setDepth(2);
        this.roomStatus = this.add.image(this.scale.width / 2, this.scale.height / 2, 'roomOpen').setScale(8).setDepth(2);

        this.menuButton = this.add.image(this.scale.width / 1.1, 90, 'menu').setDepth(5).setScale(8);
        this.menuButton.setInteractive({
            useHandCursor: true
        })
        this.menuButton.on("pointerdown", () => {
            this.scene.start("MenuScene")
        });
        this.menuButton.on("pointerout", () => {
            this.menuButton.setAlpha(1)

        });
        this.menuButton.on("pointerover", () => {
            this.menuButton.setAlpha(0.8);
        });
        // MENU
        this.createDiagnosisMenu.call(this)
        // TABS
        this.createDiagnosisTabs.call(this);
        // DECIDE BUTTON
        this.createDecideButton.call(this);
        // DECISION MENU
        this.createDecisionMenu.call(this);

        this.children.list.forEach(child => {
            if (child instanceof Phaser.GameObjects.Text) {
                child.setFontFamily('"Pixelify Sans"');
            }
        });

    }
    //RESET AI this.visitors FOR THE DAY
    resetVisitorsOfTheDay() {
        this.visitors.forEach((visitor) => {
            visitor.destroy();
        });
        this.visitorLimit = 2;
        this.numOfAIVisitors = 1;
        // CREATE this.visitors FOR THE DAY AND ADD THEM TO AN ARRAY
        this.createVisitors.call(this);
    }

    // CREATE THE NUMBER OF this.visitors FOR THE DAY AND ADD THEM TO AN ARRAY
    createVisitors() {
        this.visitors = [];
        // WHAT VISITOR NUMBER ARE WE AT
        this.visitorIndex = 0;
        let previousSocialMediaData = []
        for (let i = 0; i < this.visitorLimit; i++) {
            let randomUserData = this.socialMediaUsersData[Math.floor(Math.random() * this.socialMediaUsersData.length)];

            while (previousSocialMediaData.includes(randomUserData)) {
                randomUserData = this.socialMediaUsersData[Math.floor(Math.random() * this.socialMediaUsersData.length)];
            }
            let gender = randomUserData.Gender;
            // SEND IMAGE ASSETS DATA BASED ON RANDOM USER DATA'S GENDER
            let imageAssets = this.visitorImageAssets[gender]

            // PUSH NEW VISITOR CLASS TO VISITOR ARRAY
            this.visitors.push(new Visitor(this, randomUserData, imageAssets, 0, this.scale.height / 1.5));
            console.log('made a visitor')
            previousSocialMediaData.push(randomUserData);
        }

        // SET WHICH this.visitors ARE AI
        this.assignAIVisitors();

        // SET VISITOR TRAITS
        this.assignVisitorTraits();

        console.log(this.visitors);
    }



    // ASSIGN WHICH this.visitors ARE AI AND THEIR TRAITS
    assignAIVisitors() {
        // REPEAT THE LOOP FOR THE SET AMT OF AI this.visitors FOR THE DAY
        for (let i = 0; i < this.numOfAIVisitors; i++) {
            // INITIALLY SET A RANDOM INDEX OF AN AI VISITOR
            let randomAiVisitor = this.visitors[Math.floor(Math.random() * this.visitors.length)];
            // IF THAT INDEX IS ALREADY AN AI CHOOSE ANOTHER RANDOM INDEX
            while (randomAiVisitor.isAi == true) {
                randomAiVisitor = this.visitors[Math.floor(Math.random() * this.visitors.length)];
            }
            randomAiVisitor.isAi = true;
            this.aiVisitors.push(randomAiVisitor);
        }
    }

    // ASSIGN VISITOR TRAITS 
    assignVisitorTraits() {
        // SET UP AI VISITOR TRAITS 
        for (let aiVisitor of this.aiVisitors) {
            let randomFakeData = this.fakeSocialMediaUserData[Math.floor(Math.random() * this.fakeSocialMediaUserData.length)];

            while (randomFakeData.has_profile_pic == 1) {
                randomFakeData = this.fakeSocialMediaUserData[Math.floor(Math.random() * this.fakeSocialMediaUserData.length)];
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
                aiVisitor.traits.idCard.picture = this.diagnosisOptions[1].columns[0].options[2].id;
                aiVisitor.traits.temperature.highTemperature = this.diagnosisOptions[0].columns[0].options[2].id
            }
            else {
                aiVisitor.traits.idCard.picture = this.diagnosisOptions[1].columns[0].options[1].id;
                aiVisitor.traits.temperature.highTemperature = this.diagnosisOptions[0].columns[0].options[1].id
            }
            //  LOW TEMPERATURE TRAIT
            if (aiVisitor.data.lowTemperature < 100) {
                aiVisitor.traits.temperature.lowTemperature = this.diagnosisOptions[0].columns[1].options[2].id;
            }
            else {
                aiVisitor.traits.temperature.lowTemperature = this.diagnosisOptions[0].columns[1].options[1].id;
            }
            // NORMAL TEMPERATURE TRAIT
            if (aiVisitor.data.normalTemperature > 90) {
                aiVisitor.traits.temperature.normalTemperature = this.diagnosisOptions[0].columns[2].options[2].id;
            }
            else {
                aiVisitor.traits.temperature.normalTemperature = this.diagnosisOptions[0].columns[2].options[1].id;
            }
            // ID NAME
            if (aiVisitor.data.susLinks == 1) {
                aiVisitor.traits.idCard.name = this.diagnosisOptions[1].columns[1].options[2].id
                aiVisitor.name = '--NO NAME--';
            }
            else {
                aiVisitor.traits.idCard.name = this.diagnosisOptions[1].columns[1].options[1].id
                aiVisitor.name = this.fakeUsersData[Math.floor(Math.random() * this.fakeUsersData.length)].screen_name;
            }
            // ID DISTRICT
            if (aiVisitor.data.platform == "Twitter") {
                aiVisitor.traits.idCard.district = this.diagnosisOptions[1].columns[2].options[2].id
            }
            else if (aiVisitor.data.platform == "Facebook") {
                aiVisitor.traits.idCard.district = this.diagnosisOptions[1].columns[2].options[1].id
            }
            else if (aiVisitor.data.platform == "Instagram") {
                aiVisitor.traits.idCard.district = this.diagnosisOptions[1].columns[2].options[0].id
            }

        }
        // SET UP HUMAN VISITOR TRAITS
        for (let visitor of this.visitors) {
            // SET UP HUMAN VISITOR TRAITS SPECIFICALLY
            if (!visitor.isAi) {
                let randomFakeData = this.fakeSocialMediaUserData[Math.floor(Math.random() * this.fakeSocialMediaUserData.length)];

                while (randomFakeData.has_profile_pic == 0) {
                    randomFakeData = this.fakeSocialMediaUserData[Math.floor(Math.random() * this.fakeSocialMediaUserData.length)];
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
                    visitor.traits.idCard.picture = this.diagnosisOptions[1].columns[0].options[1].id;

                    visitor.traits.temperature.highTemperature = this.diagnosisOptions[0].columns[0].options[1].id
                }
                else {
                    visitor.traits.idCard.picture = this.diagnosisOptions[1].columns[0].options[0].id;

                    visitor.traits.temperature.highTemperature = this.diagnosisOptions[0].columns[0].options[0].id
                }
                //  LOW TEMPERATURE TRAIT
                if (visitor.data.lowTemperature < 500) {
                    visitor.traits.temperature.lowTemperature = this.diagnosisOptions[0].columns[1].options[1].id;
                }
                else {
                    visitor.traits.temperature.lowTemperature = this.diagnosisOptions[0].columns[1].options[0].id;
                }
                // NORMAL TEMPERATURE TRAIT
                if (visitor.data.normalTemperature > 70) {
                    visitor.traits.temperature.normalTemperature = this.diagnosisOptions[0].columns[2].options[1].id;
                }
                else {
                    visitor.traits.temperature.normalTemperature = this.diagnosisOptions[0].columns[2].options[0].id;
                }
                // ID NAME
                if (visitor.data.susLinks == 0) {
                    visitor.traits.idCard.name = this.diagnosisOptions[1].columns[1].options[0].id

                }
                else {
                    visitor.traits.idCard.name = this.diagnosisOptions[1].columns[1].options[1].id
                    visitor.name = this.fakeUsersData[Math.floor(Math.random() * this.fakeUsersData.length)].screen_name
                }
                // ID DISTRICT
                if (visitor.data.platform == "Twitter" || visitor.data.platform == "Facebook") {
                    visitor.traits.idCard.district = this.diagnosisOptions[1].columns[2].options[1].id
                }
                else if (visitor.data.platform == "Instagram") {
                    visitor.traits.idCard.district = this.diagnosisOptions[1].columns[2].options[0].id
                }
            }

            // SET ID PROFILE IMAGES FOR ALL this.visitors(BOTH AI AND HUMAN)
            visitor.setIDPicture();
            // SET ID TEXT INFO FOR ALL this.visitors
            visitor.setIDInfo();
        }
    }

    // CONVERT CSV DATA TO JSON
    convertCSVToJSON(csvFile) {
        let csvText = this.cache.text.get(csvFile);
        let result = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true
        });
        return result.data;
    }

    createDecideButton() {

        this.decideButton = this.add.container(60, 950);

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
            this.buttonPressSound.play();
            this.openDecisionMenu.call(this);

        });

        this.decideButton.add([background, text]);

        // Keep the button above the rest of the game
        this.decideButton.setDepth(1000);

        // Keep it fixed to the screen
        this.decideButton.setScrollFactor(0);

        // Initially hidden
        this.decideButton.setVisible(false);

    }
    createDecisionMenu() {

        this.decisionMenu = this.add.container(60, 750);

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
            this.humanDiagnosisSound.play();
            this.decideVisitorType.call(this, false);


        });

        aiButton.on("pointerdown", () => {
            this.aiDiagnosisSound.play();
            this.decideVisitorType.call(this, true);

        });

        this.decisionMenu.add([
            background,
            title,
            humanButton,
            humanText,
            aiButton,
            aiText
        ]);

        this.decisionMenu.setDepth(1001);

        this.decisionMenu.setScrollFactor(0);

        this.decisionMenu.setVisible(false);

    }
    openDecisionMenu() {

        if (this.isTransitioning) return;
        this.decideMenuOpen = !this.decideMenuOpen;
        if (this.decideMenuOpen) {
            this.decisionMenu.setVisible(this.decideMenuOpen);

            this.tweens.add({
                targets: this.decisionMenu,
                alpha: 1,
                duration: 200,
                ease: "Sine.easeOut"
            });
        }
        else {
            this.decisionMenu.setVisible(this.decideMenuOpen);

            this.tweens.add({
                targets: this.decisionMenu,
                alpha: 0,
                duration: 200,
                ease: "Sine.easeOut"
            });
        }


    }
    decideVisitorType(AiDiagnosis) {
        if (this.isTransitioning || typeof this.activeVisitor == 'undefined') return;
        // this.toggleDiagnosisMenu();
        this.isTransitioning = true;
        // Close the menu if it is open
        if (this.menuOpen) {
            this.toggleDiagnosisMenu.call(this);
        }
        if (this.IDActive) {
            this.toggleIDMenu.call(this);
        }

        // Save the character's classification
        this.activeVisitor.AiDiagnosis = AiDiagnosis;

        // Hide the decision menu
        this.decisionMenu.setVisible(false);

        // Hide the decide button
        this.decideButton.setVisible(false);

        // Determine where the character should move
        let targetX;

        if (AiDiagnosis === true) {

            // Return to original position
            targetX = this.activeVisitor.initialX;

        } else {

            // Move beyond the right edge of the canvas
            targetX = this.scale.width;
            // +
            //     this.activeVisitor.sprite.displayWidth / 2
        }

        // Move the character
        this.moveVisitor.call(this, targetX);


    }

    moveVisitor(targetX) {

        let visitor = this.activeVisitor;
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
                this.changeactiveVisitor.call(this);

            }

        });
        visitor.resumeBobbing();

    }
    endOfDayReport() {
        let numOfAccurateDiagnosis = 0;
        for (let visitor of this.visitors) {
            if (visitor.AiDiagnosis == visitor.isAi) {
                numOfAccurateDiagnosis += 1;
            }
        }
        this.inspectionAccuracy = Math.round(numOfAccurateDiagnosis / this.visitors.length * 100);

        this.createEndOfDayReport.call(this)
    }

    createEndOfDayReport() {
        this.inspectionReportSound.play();
        this.inspectionReport = this.add.container(this.scale.width / 2, this.scale.height);
        let background = this.add.rectangle(
            0, 0,
            600, 950,
            0x24202b
        );
        background.setOrigin(0.5, 0.5);
        this.inspectionReport.add(background);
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
        this.inspectionReport.add(title);

        this.inspectionReport.add(
            this.add.text(0, 0,
                `INSPECTION ACCURACY: ${this.inspectionAccuracy} %`,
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

        this.nextShiftButton = this.add.container(0, background.height / 2.5);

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
                targets: this.inspectionReport,
                y: this.scale.height + background.height / 2,
                duration: 400,
                ease: "Cubic.easeOut"
            });
            this.buttonPressSound.play();
            // ADD TO NUMBER OF GAMEPLAYS
            this.numOfGameplays += 1;
            this.resetVisitorsOfTheDay.call(this);
        });

        this.nextShiftButton.add([
            button,
            text
        ]);


        this.inspectionReport.add(this.nextShiftButton);

        // Keep the menu above the rest of the game
        this.inspectionReport.setDepth(1000);

        //Animate the menu into the scene
        this.tweens.add({
            targets: this.inspectionReport,
            y: this.scale.height / 2,
            duration: 400,
            ease: "Cubic.easeOut"
        });

    }

    changeactiveVisitor() {
        // Deactivate the previous character
        this.activeVisitor.deactivate();
        this.roomStatus.setTexture('roomOpen');
        // Move to the next player in the array
        this.visitorIndex++;
        console.log(this.visitorIndex);
        console.log(this.visitors.indexOf(this.activeVisitor));
        // Set visitor index to null once the max visitor is reached
        if (this.visitorIndex >= this.visitors.length) {
            this.visitorIndex = null;
            this.endOfDayReport.call(this);
        }

        // // Set the new active player
        // this.activeVisitor = this.visitors[this.visitorIndex];

        // this.activeVisitor.activate();

        // Update the diagnosis menu
        this.updateDiagnosisBorders.call(this);

        // Update the DECIDE button
        this.updateDecideButton();

        this.isTransitioning = false;

    }
    /**
     * CREATE DIAGNOSIS MENU
     */
    createDiagnosisMenu() {


        // Create the main menu container.
        // It starts outside the screen on the right.
        this.diagnosisMenu = this.add.container(2000, 0);

        // Create the menu background
        let background = this.add.rectangle(
            0, 0,
            850, 1080,
            0x24202b
        );

        background.setOrigin(0, 0);

        // Add background to the menu
        this.diagnosisMenu.add(background);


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

        this.diagnosisMenu.add(title);
        this.diagnosisMenu.setDepth(900);

        // Create a separate container for diagnosis options.
        // This allows us to replace the options when switching tabs
        // without destroying the background or category icons.
        this.diagnosisGrid = this.add.container(50, 0);

        this.diagnosisMenu.add(this.diagnosisGrid);

        //Display diagnosisIcons
        this.createDiagnosisIcons.call(this);


        // Create the three category tabs
        this.createDiagnosisTabs.call(this);


        // Set Temperature as the default category
        this.currentCategory = "temperature";

        // Display the Temperature diagnosis options initially
        this.createDiagnosisColumns.call(this);

    }
    /**
     * CREATE DIAGNOSIS MENU TABS
     */
    createDiagnosisTabs() {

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
                this.clickSound.play();
                this.switchDiagnosisMenu.call(this, tab.id);

            });

            this.diagnosisMenu.add(icon);

        });

    }

    /**
     * CREATE DIAGNOSIS MENU TABS
     */
    createDiagnosisIcons() {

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

            this.diagnosisMenu.add([icon, iconLabel]);

        });

    }

    switchDiagnosisMenu(categoryId) {

        this.currentCategory = categoryId;

        this.createDiagnosisColumns.call(this);

    }

    /**
     * CREATE DIAGNOSIS COLUMNS
     */
    createDiagnosisColumns() {

        // Get the currently selected category
        let category = this.diagnosisOptions.find(
            item => item.id === this.currentCategory
        );

        // Clear the previous diagnosis buttons
        this.diagnosisGrid.removeAll(true);

        // Reset the button references
        this.diagnosisButtons = [];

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
            this.diagnosisGrid.add(heading);

            // Loop through the diagnosis options in this column
            column.options.forEach((option, optionIndex) => {

                const optionY = startY + 80 + optionIndex * 200;

                this.createDiagnosisOption.call(
                    this,
                    column,
                    option,
                    columnX,
                    optionY
                );

            });

        });

        // Restore the active player's selections
        this.updateDiagnosisBorders.call(this);

    }

    createDiagnosisOption(column, option, x, y) {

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

        this.diagnosisButtons.push({

            categoryId: this.currentCategory,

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
            this.clickSound.play();
            this.selectDiagnosis.call(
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

        this.diagnosisGrid.add(optionContainer);

        // Store reference to the border for later updates
        option.border = border;

    }

    selectDiagnosis(columnId, diagnosisId) {

        if (typeof this.activeVisitor == 'undefined' || !this.activeVisitor.ready || this.isTransitioning) {
            return;
        }

        if (!this.activeVisitor || this.isTransitioning) {
            return;
        }

        this.activeVisitor.userDiagnoses[this.currentCategory][columnId] = diagnosisId;

        this.updateDiagnosisBorders.call(this);

        this.updateDecideButton();

    }

    updateDecideButton() {

        // If there is no active player, hide the button
        if (this.visitors.indexOf(this.activeVisitor) !== this.visitorIndex) {
            this.decideButton.setVisible(false);
            return;
        }

        let hasDiagnosis = false;

        // Loop through all diagnosis categories
        for (let category in this.activeVisitor.userDiagnoses) {

            // Loop through the diagnoses in each category
            for (let diagnosis in this.activeVisitor.userDiagnoses[category]) {

                // Check if at least one diagnosis has been selected
                if (this.activeVisitor.userDiagnoses[category][diagnosis] !== null) {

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
        this.decideButton.setVisible(hasDiagnosis);

    }


    updateDiagnosisBorders() {

        this.diagnosisButtons.forEach(button => {
            if (this.visitors.indexOf(this.activeVisitor) == this.visitorIndex) {
                let selectedDiagnosis =
                    this.activeVisitor.userDiagnoses[button.categoryId][button.columnId];

                button.border.setVisible(
                    selectedDiagnosis === button.diagnosisId
                );
            }
            else {
                button.border.setVisible(false);
            }

        });

    }

    toggleDiagnosisMenu() {

        this.menuOpen = !this.menuOpen;

        if (this.menuOpen) {

            // Refresh borders for the currently active player
            this.updateDiagnosisBorders.call(this);

            this.tweens.add({
                targets: this.diagnosisMenu,
                x: this.scale.width - 850,
                duration: 400,
                ease: "Cubic.easeOut"
            });

        } else {

            this.tweens.add({
                targets: this.diagnosisMenu,
                x: this.scale.width,
                duration: 400,
                ease: "Cubic.easeIn"
            });

        }

    }
    toggleIDMenu() {
        this.IDActive = !this.IDActive;
        this.activeVisitor.callID(this.IDActive);
    }

    /**
     * UPDATE
     */
    update() {

        if (typeof this.activeVisitor !== 'undefined' && this.activeVisitor.ready && this.activeVisitor.isActive) {
            // DIAGNOSIS MENU
            if (Phaser.Input.Keyboard.JustDown(this.diagnosisKey)) {
                this.buttonPressSound.play();
                this.toggleDiagnosisMenu.call(this);

            }
            // ID MENU
            if (Phaser.Input.Keyboard.JustDown(this.IDkey)) {
                this.buttonPressSound.play();
                this.toggleIDMenu.call(this);
            }
        }

        // ACTIVATE THE CURRENT VISITOR
        if (Phaser.Input.Keyboard.JustDown(this.enterKey)) {
            for (let visitor of this.visitors) {
                if (this.visitors.indexOf(visitor) == this.visitorIndex && !visitor.isActive) {
                    this.buttonPressSound.play();
                    this.roomStatus.setTexture('roomBusy');
                    visitor.activate();
                    this.activeVisitor = visitor;

                    for (let category in this.activeVisitor.userDiagnoses) {

                        for (let diagnosis in this.activeVisitor.userDiagnoses[category]) {

                            this.activeVisitor.userDiagnoses[category][diagnosis] = null;

                        }

                    }
                    this.activeVisitor.bobbing();
                    this.activeVisitor.moveTo(this.visitorTargetPosX);
                    console.log(this.activeVisitor.userDiagnoses);

                }
            }
        }
        if (typeof this.activeVisitor !== 'undefined' && this.activeVisitor.sprite.x >= this.visitorTargetPosX && !this.activeVisitor.ready) {
            this.activeVisitor.stopBobbing();
            console.log(this.activeVisitor.userDiagnoses[0])
        }

        this.temperatureReaction();

    }

    temperatureReaction() {
        // Normalize the potentiometer value to a range of 0–1
        let amount = this.sensorValue / 1023;


        // Blend from white (255, 255, 255) to red (255, 0, 0)
        let red = 255;
        let green = Math.round(255 * (1 - amount));
        let blue = Math.round(255 * (1 - amount));

        if (this.temperatureMode == 'hot') {
            this.hotButton.setTexture('hotButtonPressed');
            this.coldButton.setTexture('coldButtonUnpressed')
            red = 255;
            blue = Math.round(255 * (1 - amount));
        }
        else if (this.temperatureMode == 'cold') {
            this.coldButton.setTexture('coldButtonPressed')
            this.hotButton.setTexture('hotButtonUnpressed');
            blue = 255;
            red = Math.round(255 * (1 - amount));
        }
        // Convert RGB to a Phaser colour
        let colour = Phaser.Display.Color.GetColor(red, green, blue);

        // Apply the tint
        if (typeof this.activeVisitor !== 'undefined') {
            if (this.activeVisitor.ready) {
                if (amount > 0) {
                    if (this.temperatureMode == 'hot') {
                        if (this.activeVisitor.traits.temperature.highTemperature == this.diagnosisOptions[0].columns[0].options[0].id) {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (child.setTint) {
                                    child.setTint(colour);
                                }
                            });
                        }
                        else if (this.activeVisitor.traits.temperature.highTemperature == this.diagnosisOptions[0].columns[0].options[1].id) {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (this.activeVisitor.images.head.includes(child.texture.key) && child.setTint) {
                                    child.setTint(colour);
                                }
                                // SET ALL THE OTHER BODY PARTS TO THEIR REGULAR COLOR
                                else {
                                    child.setTint(0xffffff);
                                }
                            });
                        }
                        else {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (child.setTint) {
                                    child.setTint(0xffffff);
                                }
                            });
                        }
                    }
                    else if (this.temperatureMode == 'cold') {
                        if (this.activeVisitor.traits.temperature.lowTemperature == this.diagnosisOptions[0].columns[1].options[0].id) {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (child.setTint) {
                                    child.setTint(colour);
                                }
                            });
                        }
                        else if (this.activeVisitor.traits.temperature.lowTemperature == this.diagnosisOptions[0].columns[1].options[1].id) {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (this.activeVisitor.images.head.includes(child.texture.key) && child.setTint) {
                                    child.setTint(colour);
                                }
                                // SET ALL THE OTHER BODY PARTS TO THEIR REGULAR COLOR
                                else {
                                    child.setTint(0xffffff);
                                }
                            });
                        }
                        else {
                            this.activeVisitor.imageContainer.each((child) => {
                                if (child.setTint) {
                                    child.setTint(0xffffff);
                                }
                            });
                        }
                    }
                }
                else {
                    this.activeVisitor.breathing(this.diagnosisOptions[0].columns[2]);
                }

            }
            else {
                this.activeVisitor.imageContainer.each((child) => {
                    if (child.setTint) {
                        child.setTint(0xffffff);
                    }
                });
            }
        }

    }

}