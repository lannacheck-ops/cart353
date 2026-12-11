export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
        this.clickSound;
        this.gameMusic;
    }

    preload() {
        this.load.image("background", "./assets/AI_Detector_Scene_StartScreen.png");
        this.load.audio('click', './assets/sounds/click.wav');
        this.load.audio('game_music', './assets/sounds/game_music.wav');
    }

    create() {
        this.sound.stopAll();
        this.gameMusic = this.sound.add('game_music', {
            volume: 0.2,
            loop: true,
            rate: 1
        });
        this.textures.each((texture) => {
            texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
        });
        this.gameMusic.play();
        this.clickSound = this.sound.add('click', {
            volume: 1,
            loop: false,
            rate: 1
        })
        let color = { value: 0xffffff };
        let menuButtons = ["TUTORIAL", "NORMAL MODE", "TIMED MODE"];
        this.add.image(this.scale.width / 2, this.scale.height / 2, "background").setScale(6);
        let startX = this.scale.width / 2;
        let startY = this.scale.height / 2;

        // Create a button for each option the menuButtons Array
        menuButtons.forEach((button, buttonIndex) => {
            let buttonContainer = this.add.container(startX, startY + (buttonIndex * 100));
            let bgWidth = button.length * 40;
            let bgHeight = 90
            let buttonBg = this.add.graphics();
            buttonBg.fillStyle(0x24202b, 1);
            buttonBg.fillRoundedRect(-bgWidth / 2, -bgHeight / 2, bgWidth, bgHeight, 20);
            // this.add.rectangle(0, 0, button.length * 40, 70, 0x24202b).setOrigin(0.5, 0.5);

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
            buttonBg.setInteractive(
                new Phaser.Geom.Rectangle(-bgWidth / 2, -bgHeight / 2, bgWidth, bgHeight),
                Phaser.Geom.Rectangle.Contains, {
                useHandCursor: true
            });

            buttonBg.on("pointerover", () => {
                this.input.setDefaultCursor("pointer");
                buttonBg.clear();
                buttonBg.fillStyle(0x777777);
                buttonBg.fillRoundedRect(-bgWidth / 2, -bgHeight / 2, bgWidth, bgHeight, 20);
            });

            buttonBg.on("pointerout", () => {
                buttonBg.clear();
                buttonBg.fillStyle(0x24202b);
                buttonBg.fillRoundedRect(-bgWidth / 2, -bgHeight / 2, bgWidth, bgHeight, 20);
                this.input.setDefaultCursor("default");
            });
            // CALL DIFF SCENES
            buttonBg.on("pointerdown", () => {
                this.input.setDefaultCursor("default");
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
            this.scene.start("TutorialScene");
        }
        else if (buttonName == "NORMAL MODE") {
            this.scene.start("GameScene");
        }
        else if (buttonName == "TIMED MODE") {
            this.scene.start("GameScene");
        }
    }
}