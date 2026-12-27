import { App } from "@slack/bolt";
import { config } from "dotenv";
import { channel } from "node:diagnostics_channel";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => { //REACTION TO PERSON JOINING CHANNEL
        if (event.channel === process.env.CHANNEL_ID) {
            await say (`Meow <@${event.user}>!`)
        }
    });

    app.message('groszek', async ({ message, say }) => {
        await say (`meow? (how did you know my name :face_with_raised_eyebrow:)`)
    })

    app.command('/random-cat-picture', async ({ command, ack, respond }) => {
        await ack(); // Acknowledge command request
        let number = Math.floor(Math.random() * (Math.floor(16)-Math.ceil(1)+1) + Math.ceil(1));
        if (number === 1) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat laying on the floor while i am making this bot",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-faa1-7279-812e-3c287e30ce9d/cat%20on%20the%20floor.jpg",
			    "alt_text": "cat laying on the floor"
		        }
	            ]
            });
        }
        if (number === 2) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "The cat randomaly finding a spot to get in",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f33f-7b1b-aeb2-12700239efe9/cat%20in%20my%20nightstand.jpg",
			    "alt_text": "cat in my nightstand"
		        }
	            ]
            });
        }
        if (number === 3) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "Cat going into small gap between my warderobe and the wall",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f20d-719a-a2bd-d7b7416be00f/cat%20going%20into%20crevace.jpg",
			    "alt_text": "cat in gap"
		        }
	            ]
            });
        }
        if (number === 4) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat in the sink",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f639-7fde-9fb9-ea8e272a4018/cat%20in%20sink.jpg",
			    "alt_text": "My cat in the sink"
		        }
	            ]
            });
        }
        if (number === 5) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat in the sink",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f550-73ea-bce0-e8550f8f2edf/cat%20in%20sink%202.jpg",
			    "alt_text": "My cat in the sink"
		        }
	            ]
            });
        }
        if (number === 6) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "Cat sleeping on my bed",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f7fb-7dc9-9837-6546ea8b771f/cat%20on%20my%20bed.jpg",
			    "alt_text": "Cat sleeping on my bed"
		        }
	            ]
            });
        }
        if (number === 7) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "Cat on my chair",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f8d1-722d-a3ab-a52400cfb2aa/cat%20on%20my%20chair.jpg",
			    "alt_text": "Cat on my chair"
		        }
	            ]
            });
        }
        if (number === 8) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "The cat decided to sit on my chair's armrest, even though he barely fit",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f9bd-76d6-82e9-6ad49b120706/cat%20on%20my%20chairs%20armrest.jpg",
			    "alt_text": "Cat on my chair's armrest"
		        }
	            ]
            });
        }
        if (number === 9) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "This is one of the first pictures i have of my cat! It is laying under a couch",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f11e-7864-ad42-0188e7e5db3e/little%20cat%20under%20couch.jpg",
			    "alt_text": "Little cat under couch"
		        }
	            ]
            });
        }
        if (number === 10) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "This is one of the first pictures i have of my cat! It is laying under a couch",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-efe7-70ee-9bda-75420375257e/little%20cat%20under%20couch%202.jpg",
			    "alt_text": "Little cat under couch"
		        }
	            ]
            });
        }
        if (number === 11) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat sleeping next to his toy when he was little",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-eef7-790b-9cbf-7c4b3443e5a5/little%20cat%20sleeping%20next%20to%20toy.jpg",
			    "alt_text": "My cat sleeping next to his toy when he was little"
		        }
	            ]
            });
        }
        if (number === 12) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat on the stairs to the basement with his brother",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-edcd-7018-8d0b-b10500539aa6/cats%20on%20the%20stairs.jpg",
			    "alt_text": "My cat on the stairs to the basement with his brother"
		        }
	            ]
            });
        }
        if (number === 13) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "Sleeping on the windowsill with his brother",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-fba6-7a21-8e8d-64d11068c3aa/cat%20sleeping%20on%20windowsill.jpg",
			    "alt_text": "My cat sleeping on the windowsill with his brother"
		        }
	            ]
            });
        }

        if (number === 14) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "We put some chicken in this room so the cats wouldn't eat it, but someone left the door open and he found it... This is him looking for more after eating some before",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f6d1-7a01-ac87-11f710e7d8bd/cat%20looking%20for%20chicken.jpg",
			    "alt_text": "Cat looking for chicken"
		        }
	            ]
            });
        }

        if (number === 15) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "One night i just found my cat going to laying in the warm dryer with his brother",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-fc95-7f7b-9c5a-4d53146f11ba/cats%20in%20drying%20machine.jpg",
			    "alt_text": "Cats in the drying machine"
		        }
	            ]
            });
        }

        if (number === 16) {
            await respond({
	            "blocks": [
		        {
			    "type": "image",
			    "title": {
			    	"type": "plain_text",
			    	"text": "My cat just willingly walked into the (cold) oven, also the door was open so he could leave any time he wanted to!",
			    	"emoji": true
			    },
			    "image_url": "https://cdn.hackclub.com/01a2b5bc-f424-728c-949c-27c3101e6c17/cat%20in%20oven.jpg",
			    "alt_text": "Cat in oven looking at light"
		        }
	            ]
            });
        }

    });
    

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!')
})();
