import MenuScene from "./menuScene.js";
import GameScene from "./gameScene.js";
import TutorialScene from "./tutorialScene.js"

const config = {
    type: Phaser.AUTO,

    width: 2000,
    height: 1080,

    backgroundColor: "#202830",
    scale: {
        mode: Phaser.Scale.FIT,       // Scales canvas to fit while maintaining aspect ratio
        autoCenter: Phaser.Scale.CENTER_BOTH // Centers canvas horizontally and vertically
    },

    scene: [
        MenuScene,
        GameScene,
        TutorialScene
    ]
};
document.fonts.load('24px "Pixelify Sans"').then(() => {
    const game = new Phaser.Game(config);
});

