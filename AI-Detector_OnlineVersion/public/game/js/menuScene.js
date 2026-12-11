export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
        this.clickSound;
    }

    preload() {
        this.load.image("background", "./assets/AI_Detector_Scene_StartScreen.png");
        this.load.audio('click', './assets/sounds/click.wav');
    }

    create() {
        this.textures.each((texture) => {
            texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
        });
        this.clickSound = this.sound.add('click', {
            volume: 1,
            loop: false,
            rate: 1
        })

        let menuButtons = ["TUTORIAL", "NORMAL MODE", "TIMED MODE"];
        this.add.image(this.scale.width / 2, this.scale.height / 2, "background").setScale(6);
        let startX = this.scale.width / 2;
        let startY = this.scale.height / 2;
        // Create a button for each option the menuButtons Array
        menuButtons.forEach((button, buttonIndex) => {
            let buttonContainer = this.add.container(startX, startY + (buttonIndex * 90));
            let buttonBg = this.add.rectangle(0, 0, button.length * 40, 70, 0x24202b).setOrigin(0.5, 0.5);
            let buttonText = this.add.text(0, 0, button, {
                fontSize: "60px",
                color: "#ffffff",
                fontFamily: '"Pixelify Sans"'
            }).setOrigin(0.5, 0.5);
            buttonContainer.add([
                buttonBg,
                buttonText
            ]);
            // Make the image interactive
            buttonBg.setInteractive({
                useHandCursor: true
            });


            // CALL SELECT DIAGNOSIS
            buttonBg.on("pointerdown", () => {
                this.clickSound.play();
                this.selectMenu.call(
                    this,
                    button
                );
            })
        })

    }

    selectMenu(buttonName) {
        if (buttonName == "TUTORIAL") {
            this.scene.start("GameScene");
        }
        else if (buttonName == "NORMAL MODE") {
            this.scene.start("GameScene");
        }
        else if (buttonName == "TIMED MODE") {
            this.scene.start("GameScene");
        }
    }
}