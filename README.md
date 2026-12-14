# AI INSPECTOR
<img width="1031" height="207" alt="image" src="https://github.com/user-attachments/assets/8416c809-a498-4fe6-b7a9-2f245f6bf30d" />

# CONTEXT
In a postapocalyptic world where AI bots have achieved to impersonate the human physical form, humans no longer fear being replaced but being terminated.

It is hasn't been easy but the remaining humans have found refugee in safe zones away from these bots. In each of these safe zones, they speak of an Inspector, a person who all the survivors in the camp depend on. 

They say the Inspector's job is to ensure only humans are allowed into the safe zone and *nothing* else. This may seem easy on the surface, but AIs don't play easy. They pose as humans not only physically but behaviourally to try to infiltrate these safe zones in order to take everything humans have ever tried to create for themselves.

That is where the AI Inspector comes in. The Inspector ensure the survival of the human race.

# DESCRIPTION
AI INSPECTOR is a 2D pixel game where players play as an AI Inspector at the check in point of a safe zone for humans in postapocalyptic world taken over by AI bots. Players are tasked with inspecting each visitor at the checkpoint and make a decision based on the inspection results. This decision dictates the survival of the safe zone so players must inspect carefully to decide if the visitor is a HUMAN or an AI.

Project Online Version Link: https://lannacheck-ops.github.io/cart353/AI-Detector_OnlineVersion/public/game/game.html 

<img width="1607" height="865" alt="image" src="https://github.com/user-attachments/assets/1d70ed6b-f6b0-4c9f-9064-c2fb257ad37c" />

# GAMEPLAY

## ADMISSION
-  Press "ENTER" to admit a new visit, when the room status is open (shown at the top left of the screen)

## INSPECTION
### DIAGNOSIS TAB
- Press "D" to open or close the Diagnosis tab (this only works if there is a visitor in the room)
- Press the thermometer icon to show temperature related traits on the Diagnosis tab
- Press the id card icon to show id related traits on the Diagnosis tab
- Click on the images to assign the visitor's traits

### TRAITS
- Traits on the first row of the Diagnosis tab are Human traits
- Traits on the second row of the Diagnosis tab are AI likely traits
- Traits on the last row of the Diagnosis tab are AI traits

### ID INSPECTION
- Press "I" to open or close the visitor ID (this only works if there is a visitor in the room)
- Pay close attention to the ID photo, name and district and assign the corresponding trait in the Diagnosis tab under the ID traits category

### TEMPERATURE INSPECTION (ONLY WITH ARDUINO CONTROLLER)
- Press the push button to switch between hot and cold temperatures
- Use the knob (potentiometer) to adjust the temperature intensity
- Observe the visitor reaction and assign their trait in the Diagnosis tab  under the Temperature traits category

### BREATHING INSPECTION 
- Observe the visitor breathing and assign their trait in the Diagnosis tab under the Temperature traits category

### DECISION
- Select at least one trait in the diagnosis tab to display the decision button
- Click on the Decide button and choose if the visitor is a Human or an AI

# MOTIVATIONS

As I was scrolling on my social media feed, I noticed something very disturbing about the type of content I was seeing. I noticed AI generated content was becoming very common and also less noticeable. To start off, I consider myself as someone who is against the use of AI to create art related media and content and because of this, I avoid engaging in content related to AI. However, it is becoming harder and harder to different between AI generated media and human generated media. What is even scarier is that real art gets accused of being AI generated meanwhile some AI art goes under radar. As a social media user, I constantly find myself "inspecting" whether a piece of media is AI or real which can be very exhausting due to the blurred lines between AI generated traits and Human generated traits. 

With the each advancement of AI technology, it becomes almost impossible to notice difference between what is real or what is "fake" and it leads us to constantly have a sense of mistrust of whether the content we consume is truly human made. I wanted to explore these ideas in the form of a game to have players question: just because it seems to have AI likely traits, is it truly and AI ? My goal is not for people to get scared of the AI apocalypse but just to question themselves before they immediately label something as AI or Human.

# INSPIRATIONS
AI INSPECTOR was heavily inspired by two games: *Quarantine Zone* and *That's Not My Neighbor* 

*Quarantine Zone* is a game set in world following a zombie outbreak where players are put in charge of screening refugees, managing base resources, and holding back the infected.
<img width="300" height="140" alt="image of Quarantine Zone cover" src="https://github.com/user-attachments/assets/82975d24-c262-4c69-93cc-6cba01cb4925" />


*That's Not My Neighbor* is a 2D horror job-simulator game created by Nacho Sama and set in 1955, where you play an apartment building doorman tasked with separating real human tenants from shapeshifting doppelgangers
<img width="1200" height="497" alt="image of That's Not My Neighbor COver" src="https://github.com/user-attachments/assets/2ddbbf51-841a-4e97-b762-a287d3dfb47c" />

The job simulator aspect of these games as well as the game features heavily inspired AI INSPECTOR. 

# ATTRIBUTION

## Technologies Used
- HTML5, CSS, JavaScript - Structure, interactivity and logic
- Runtime environment: Node.js
- Backend framework: Express.js
- Libraries: SerialPort, ReadlineParser, Socket.IO
- Game framework: Phaser
- Alternative controller: Arduino

## APIS Used
- Social Media User Data : https://www.kaggle.com/datasets/arindamsahoo/social-media-users/data
- Fake Social Media User Data : https://www.kaggle.com/datasets/satishkumarprajapati/fake-social-media-account-detection-dataset

## SFX AND MUSIC
- [Freesound.org](https://freesound.org/)

## ART
- [LFC.ck](https://www.instagram.com/lfc.ck?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==)

## Author
### Lanna


