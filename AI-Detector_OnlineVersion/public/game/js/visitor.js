export class Visitor {

    constructor(scene, userData, images, x, y) {

        this.scene = scene;
        this.name = userData.Name;
        this.gender = userData.Gender;
        this.images = images;

        this.initialX = x;
        this.initialY = y;

        // Store this character's diagnoses
        this.userDiagnoses = {

            temperature: {
                highTemperature: null,
                lowTemperature: null,
                normalTemperature: null
            },
            idCard: {
                picture: null,
                name: null,
                district: null
            }
        };

        // Store character's actual traits
        this.traits = {

            temperature: {
                highTemperature: null,
                lowTemperature: null,
                normalTemperature: null
            },
            idCard: {
                picture: null,
                name: null,
                district: null
            }
        };

        this.data = {
            highTemperature: null,
            lowTemperature: null,
            normalTemperature: null,
            usernameRandom: null,
            susLinks: null,
            platform: null

        }

        //ID PT 1
        this.IDProfile = scene.add.container(141, 200);
        // Text Info Container
        this.IDinfo = scene.add.container(-205, -105);

        this.birthday = scene.add.text(0, 186, userData.DOB, { fontSize: '27px', fill: '#000000', fontFamily: '"Pixelify Sans"' });
        this.IDinfo.add(this.birthday);

        // SPRITE CONTAINER
        this.sprite = scene.add.container(x, y);
        this.imageContainer = scene.add.container(0, 0);

        // SET SPRITE RANDMOZIED CHARACTER IMAGES
        if (userData.Gender == 'Female') {
            this.backHair = scene.add.image(0, 0, images.back_hair[Math.floor(Math.random() * images.back_hair.length)]);
            this.head = scene.add.image(0, 0, images.head[Math.floor(Math.random() * images.head.length)]);
            this.body = scene.add.image(0, 0, images.body[Math.floor(Math.random() * images.body.length)]);
            this.frontHair = scene.add.image(0, 0, images.front_hair[Math.floor(Math.random() * images.front_hair.length)]);
            this.eyes = scene.add.image(0, 0, images.eyes[Math.floor(Math.random() * images.eyes.length)]);
            this.brows = scene.add.image(0, 0, images.brows[Math.floor(Math.random() * images.brows.length)]);
            this.nose = scene.add.image(0, 0, images.nose[Math.floor(Math.random() * images.nose.length)]);
            this.mouth = scene.add.image(0, 0, images.mouth[Math.floor(Math.random() * images.mouth.length)]);
            this.imageContainer.removeAll();
            this.imageContainer.add([
                this.backHair,
                this.head,
                this.body,
                this.frontHair,
                this.eyes,
                this.brows,
                this.nose,
                this.mouth
            ])

        }
        else {
            this.head = scene.add.image(0, 0, images.head[Math.floor(Math.random() * images.head.length)]);
            this.body = scene.add.image(0, 0, images.body[Math.floor(Math.random() * images.body.length)]);
            this.hair = scene.add.image(0, 0, images.hair[Math.floor(Math.random() * images.hair.length)]);
            this.eyes = scene.add.image(0, 0, images.eyes[Math.floor(Math.random() * images.eyes.length)]);
            this.brows = scene.add.image(0, 0, images.brows[Math.floor(Math.random() * images.brows.length)]);
            this.nose = scene.add.image(0, 0, images.nose[Math.floor(Math.random() * images.nose.length)]);
            this.mouth = scene.add.image(0, 0, images.mouth[Math.floor(Math.random() * images.mouth.length)]);
            this.beard = scene.add.image(0, 0, images.beard[Math.floor(Math.random() * images.beard.length)]);
            this.imageContainer.removeAll();
            this.imageContainer.add([
                this.head,
                this.body,
                this.hair,
                this.eyes,
                this.brows,
                this.nose,
                this.mouth,
                this.beard
            ]);

        }
        this.imageContainer.each((child) => {
            if (child.setOrigin) {
                child.setOrigin(0.5, 1);
            }
            if (child.setTint) {
                child.setTint(0xffffff);
            }
            scene.textures.get(child).setFilter(
                Phaser.Textures.FilterMode.NEAREST
            );
        });


        this.sprite.add(this.imageContainer);

        this.sprite.setScale(4);

        // this.sprite.setDepth(1);

        this.IDProfile.setScale(2.5);

        // ID
        this.IDContainer = scene.add.container(scene.scale.width / 2, scene.scale.height);

        this.IDImage = scene.add.image(0, 0, 'id_card').setScale(4.3);

        this.IDContainer.add([
            scene.add.image(0, 0, 'id_card_profile_frame').setScale(4.3),
            this.IDProfile,
            this.IDImage,
            this.IDinfo
        ]);
        // this.IDContainer.setDepth(2);
        this.isActive = false;
        this.ready = false;
        this.AiDiagnosis = null;
        this.isAi = false;
        // STORE TWEEN REFERENCES
        this.bobbingTween = null;
        this.movementTween = null;
        this.breathingTween = null;
        this.walkSound = scene.sound.add('footsteps', {
            volume: 1.8,
            loop: true,
            rate: 0.8
        });
        this.breathingSound = scene.sound.add('footsteps', {
            volume: 1,
            loop: true,
            rate: 1
        });
    }
    destroy() {
        this.sprite.destroy();
        this.IDContainer.destroy();
        this.breathingSound.stop();
        this.walkSound.stop();
    }
    //
    activate() {
        this.isActive = true;
    }

    deactivate() {
        this.isActive = false;
    }

    // BOBBING ANIMATION
    bobbing() {

        if (this.bobbingTween && this.bobbing) {
            return;
        }
        this.walkSound.play();
        this.bobbingTween = this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y + 20,
            duration: 300,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    stopBobbing() {
        if (this.bobbingTween) {
            this.bobbingTween.pause();

            this.scene.tweens.add({
                targets: this.sprite,
                y: this.sprite.y,
                duration: 80,
                ease: 'Sine.easeInOut',
                repeat: 1
            });
            this.walkSound.stop();
            this.ready = true;
        }
    }

    resumeBobbing() {
        if (this.bobbingTween) {
            this.walkSound.play();
            this.bobbingTween.resume();
        }
    }

    moveTo(targetX) {
        this.movementTween = this.scene.tweens.add({
            targets: this.sprite,
            x: targetX,
            duration: 4000,
            ease: 'Linear'
        })
    }

    callID(IDActive) {
        if (IDActive) {
            this.scene.tweens.add({
                targets: this.IDContainer,
                y: this.scene.scale.height / 3,
                duration: 400,
                ease: "Cubic.easeOut"
            })
        }
        else {
            this.scene.tweens.add({
                targets: this.IDContainer,
                y: this.scene.scale.height,
                duration: 400,
                ease: "Cubic.easeOut"
            })
        }
    }

    setIDPicture() {
        if (this.gender == 'Female') {
            // If the profile image is available
            if (this.traits.idCard.picture == 'available' || this.traits.idCard.picture == 'mismatched') {
                this.IDProfile.add([
                    this.scene.add.image(0, 0, this.backHair.texture.key),
                    this.scene.add.image(0, 0, this.head.texture.key),
                    this.scene.add.image(0, 0, this.frontHair.texture.key),
                    this.scene.add.image(0, 0, this.eyes.texture.key),
                    this.scene.add.image(0, 0, this.brows.texture.key),
                    this.scene.add.image(0, 0, this.nose.texture.key),
                    this.scene.add.image(0, 0, this.mouth.texture.key)
                ])
            }
            else if (this.traits.idCard.picture == 'unavailable') {
                this.IDProfile.removeAll();
                this.IDProfile.add(this.scene.add.image(0, 0, 'id_nopfp'));
            }

        }
        else {
            if (this.traits.idCard.picture == 'available' || this.traits.idCard.picture == 'mismatched') {
                this.IDProfile.add([
                    this.scene.add.image(0, 0, this.head.texture.key),
                    this.scene.add.image(0, 0, this.hair.texture.key),
                    this.scene.add.image(0, 0, this.eyes.texture.key),
                    this.scene.add.image(0, 0, this.brows.texture.key),
                    this.scene.add.image(0, 0, this.nose.texture.key),
                    this.scene.add.image(0, 0, this.mouth.texture.key),
                    this.scene.add.image(0, 0, this.beard.texture.key)
                ]);

            }
            else if (this.traits.idCard.picture == 'unavailable') {
                this.IDProfile.removeAll();
                this.IDProfile.add(this.scene.add.image(0, 0, 'id_nopfp'));
            }
        }

        // Pick a random child from theidprofile container
        this.profileChildren = this.IDProfile.getAll();
        this.profileRandomChild = this.profileChildren[
            Math.floor(Math.random() * this.profileChildren.length)
        ];
        // console.log(this.profileRandomChild.texture.key)
        // If IDpic is mismatched
        if (this.traits.idCard.picture == 'mismatched') {
            if (this.gender == 'Female') {
                if (this.images.back_hair.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.back_hair[Math.floor(Math.random() * this.images.back_hair.length)]);
                }
                else if (this.images.head.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.head[Math.floor(Math.random() * this.images.head.length)]);
                }
                else if (this.images.front_hair.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.front_hair[Math.floor(Math.random() * this.images.front_hair.length)]);
                }
                else if (this.images.eyes.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.eyes[Math.floor(Math.random() * this.images.eyes.length)]);
                }
                else if (this.images.brows.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.brows[Math.floor(Math.random() * this.images.brows.length)]);
                }
                else if (this.images.nose.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.nose[Math.floor(Math.random() * this.images.nose.length)]);
                }
                else if (this.images.mouth.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.mouth[Math.floor(Math.random() * this.images.mouth.length)]);
                }
            }
            else {
                if (this.images.head.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.head[Math.floor(Math.random() * this.images.head.length)]);
                }
                else if (this.images.hair.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.hair[Math.floor(Math.random() * this.images.hair.length)]);
                }
                else if (this.images.eyes.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.eyes[Math.floor(Math.random() * this.images.eyes.length)]);
                }
                else if (this.images.brows.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.brows[Math.floor(Math.random() * this.images.brows.length)]);
                }
                else if (this.images.nose.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.nose[Math.floor(Math.random() * this.images.nose.length)]);
                }
                else if (this.images.mouth.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.mouth[Math.floor(Math.random() * this.images.mouth.length)]);
                }
                else if (this.images.beard.includes(this.profileRandomChild.texture.key)) {
                    this.profileRandomChild.setTexture(this.images.beard[Math.floor(Math.random() * this.images.beard.length)]);
                }
            }

        }


        this.IDProfile.each((child) => {
            if (child.setOrigin) {
                child.setOrigin(0.5, 1);
            }
            this.scene.textures.get(child).setFilter(
                Phaser.Textures.FilterMode.NEAREST
            );
        });

    }
    setIDInfo() {
        if (this.name.length > 11) {
            this.name = this.name.slice(0, 11);
        }
        this.IDinfo.add([
            this.scene.add.text(0, 0, this.name, { fontSize: '27px', fill: '#000000', fontFamily: '"Pixelify Sans"' }),
            this.scene.add.text(0, 93, this.traits.idCard.district, { fontSize: '27px', fill: '#000000', fontFamily: '"Pixelify Sans"' })
        ])
    }
    breathing(diagnosisOptions) {
        if (this.breathingTween && this.breathing) {
            return;
        }
        if (this.isAi == false) {
            if (this.traits.temperature.normalTemperature == diagnosisOptions.options[0].id) {

                this.breathingSound.play();
                this.breathingSound.setRate(0.5);
                this.breathingTween = this.scene.tweens.add({
                    targets: this.body,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 800,
                    yoyo: true,
                    repeat: -1,
                    ease: 'Sine.easeInOut'
                });
            }
            else if (this.traits.temperature.normalTemperature == diagnosisOptions.options[1].id || this.traits.temperature.normalTemperature == diagnosisOptions.options[2].id) {
                this.breathingSound.play();
                this.breathingSound.setRate(1.6);
                this.breathingTween = this.scene.tweens.add({
                    targets: this.body,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 300,
                    yoyo: true,
                    repeat: -1,
                    ease: 'Sine.easeInOut'
                });
            }
        }
        // IF THE VISITOR IS AN AI SET ITS BREATHING
        else {
            if (this.traits.temperature.normalTemperature == diagnosisOptions.options[0].id || this.traits.temperature.normalTemperature == diagnosisOptions.options[1].id) {
                this.breathingSound.play();
                this.breathingSound.setRate(1.6);
                this.breathingTween = this.scene.tweens.add({
                    targets: this.body,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 300,
                    yoyo: true,
                    repeat: -1,
                    ease: 'Sine.easeInOut'
                });
            }
            else if (this.traits.temperature.normalTemperature == diagnosisOptions.options[2].id) {

            }
        }

    }

    stopBreathing() {
        if (this.breathingTween) {
            this.breathingSound.stop();
            this.breathingTween.pause();
        }
    }
}