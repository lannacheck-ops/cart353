export default class TutorialScene extends Phaser.Scene {
    constructor() {
        super("TutorialScene");

        // TUTORIAL 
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

    preload() {
        this.load.image("background", "./assets/AI_Detector_Scene_StartScreen.png");
    }

    create() {
        this.add.image(this.scale.width / 2, this.scale.height / 2, "background").setScale(8);

        let startButton = this.add.text(800, 500, "START", {
            fontSize: "40px",
            color: "#ffffff",
            fontFamily: '"Pixelify Sans"'
        });

        startButton.setInteractive();

        startButton.on("pointerdown", () => {
            this.scene.start("GameScene");
        });
    }
}