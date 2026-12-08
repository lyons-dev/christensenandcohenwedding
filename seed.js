const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000
});

async function seedDatabase() {
    try {
        await client.connect();

        const database = client.db('weddingDB');

        const users = database.collection('users');
        const registry = database.collection('registry');
        const rsvps = database.collection('rsvps');

        // Initial guest list
        const guests = [
            // Groom's side
            { firstName: 'mathias', lastName: 'crenshaw', side: 'groom', plusOneAllowed: false },
            { firstName: 'conner', lastName: 'danelson', side: 'groom', plusOneAllowed: false },
            { firstName: 'tytus', lastName: 'wolf', side: 'groom', plusOneAllowed: false },
            { firstName: 'lucas', lastName: 'slattery', side: 'groom', plusOneAllowed: false },
            { firstName: 'ryan', lastName: 'ziegler', side: 'groom', plusOneAllowed: false },
            { firstName: 'thai', lastName: 'davis', side: 'groom', plusOneAllowed: false },
            { firstName: 'evan', lastName: 'hankinson', side: 'groom', plusOneAllowed: true },
            { firstName: 'casey', lastName: 'boudreu', side: 'groom', plusOneAllowed: true },
            { firstName: 'jake', lastName: 'koglemeier', side: 'groom', plusOneAllowed: true },
            { firstName: 'roman', lastName: 'velasquez', side: 'groom', plusOneAllowed: false },
            { firstName: 'brian', lastName: 'yun', side: 'groom', plusOneAllowed: false },
            { firstName: 'jackson', lastName: 'mccray', side: 'groom', plusOneAllowed: false },
            { firstName: 'zach', lastName: 'murphy', side: 'groom', plusOneAllowed: false },
            { firstName: 'abby', lastName: 'grace', side: 'groom', plusOneAllowed: false },
            { firstName: 'daniel', lastName: 'mckeon', side: 'groom', plusOneAllowed: false },
            { firstName: 'patrick', lastName: 'ayres', side: 'groom', plusOneAllowed: false },
            { firstName: 'everett', lastName: 'vallergra', side: 'groom', plusOneAllowed: false },
            { firstName: 'caleb', lastName: 'weaver', side: 'groom', plusOneAllowed: false },
            { firstName: 'joel', lastName: 'cohen', side: 'groom', plusOneAllowed: false },
            { firstName: 'melissa', lastName: 'cohen', side: 'groom', plusOneAllowed: false },
            { firstName: 'paul', lastName: 'schulte', side: 'groom', plusOneAllowed: false },
            { firstName: 'kathy', lastName: 'schulte', side: 'groom', plusOneAllowed: false },
            { firstName: 'chris', lastName: 'schulte', side: 'groom', plusOneAllowed: false },
            { firstName: 'mackenzie', lastName: 'schulte', side: 'groom', plusOneAllowed: false },
            { firstName: 'colin', lastName: 'supko', side: 'groom', plusOneAllowed: true },
            { firstName: 'andrew', lastName: 'ross', side: 'groom', plusOneAllowed: false },
            { firstName: 'justin', lastName: 'yeager', side: 'groom', plusOneAllowed: false },
            { firstName: 'kenny', lastName: 'buckland', side: 'groom', plusOneAllowed: false },
            { firstName: 'mike', lastName: 'lechter', side: 'groom', plusOneAllowed: false },
            { firstName: 'devon', lastName: 'sreecharana', side: 'groom', plusOneAllowed: false },
            { firstName: 'paul', lastName: 'bailey', side: 'groom', plusOneAllowed: true },
            { firstName: 'trevor', lastName: 'halpern', side: 'groom', plusOneAllowed: true },
            { firstName: 'dan', lastName: 'taylor', side: 'groom', plusOneAllowed: false },
            { firstName: 'megan', lastName: 'taylor', side: 'groom', plusOneAllowed: false },
            { firstName: 'brooke', lastName: 'kelly', side: 'groom', plusOneAllowed: false },
            { firstName: 'paul', lastName: 'kelly', side: 'groom', plusOneAllowed: false },

            // Bride's side
            { firstName: 'mitchell', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'natalie', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'noah', lastName: 'pack', side: 'bride', plusOneAllowed: false },
            { firstName: 'elizabeth', lastName: 'pack', side: 'bride', plusOneAllowed: false },
            { firstName: 'drew', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'ashlynn', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'kate', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'neil', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'kelly', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'olivia', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'john', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'kay', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'randy', lastName: 'rich', side: 'bride', plusOneAllowed: false },
            { firstName: 'margene', lastName: 'rich', side: 'bride', plusOneAllowed: false },
            { firstName: 'jan', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'andy', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'spencer', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'allison', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'william', lastName: 'christensen', side: 'bride', plusOneAllowed: true },
            { firstName: 'annie', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'michelle', lastName: 'duncan', side: 'bride', plusOneAllowed: false },
            { firstName: 'brynlie', lastName: 'duncan', side: 'bride', plusOneAllowed: false },
            { firstName: 'cameron', lastName: 'duncan', side: 'bride', plusOneAllowed: false },
            { firstName: 'james', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'kerry', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'rulon', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'michael', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'sydney', lastName: 'christensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'sabrina', lastName: 'langford', side: 'bride', plusOneAllowed: false },
            { firstName: 'allen', lastName: 'langford', side: 'bride', plusOneAllowed: false },
            { firstName: 'tara', lastName: 'fatima', side: 'bride', plusOneAllowed: true },
            { firstName: 'megan', lastName: 'ethington', side: 'bride', plusOneAllowed: true },
            { firstName: 'gillian', lastName: 'lyons', side: 'bride', plusOneAllowed: true },
            { firstName: 'farhan', lastName: 'babur', side: 'bride', plusOneAllowed: false },
            { firstName: 'sofie', lastName: 'babur', side: 'bride', plusOneAllowed: false },
            { firstName: 'janet', lastName: 'lyons', side: 'bride', plusOneAllowed: false },
            { firstName: 'mike', lastName: 'lyons', side: 'bride', plusOneAllowed: false },
            { firstName: 'henry', lastName: 'hoang', side: 'bride', plusOneAllowed: true },
            { firstName: 'noelle', lastName: 'albertson', side: 'bride', plusOneAllowed: false },
            { firstName: 'natalie', lastName: 'eralie', side: 'bride', plusOneAllowed: false },
            { firstName: 'mike', lastName: 'eralie', side: 'bride', plusOneAllowed: false },
            { firstName: 'logan', lastName: 'zhao', side: 'bride', plusOneAllowed: false },
            { firstName: 'jake', lastName: 'wright', side: 'bride', plusOneAllowed: false },
            { firstName: 'michelle', lastName: 'wright', side: 'bride', plusOneAllowed: false },
            { firstName: 'steve', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'anne', lastName: 'webster', side: 'bride', plusOneAllowed: false },
            { firstName: 'lauren', lastName: 'duncan', side: 'bride', plusOneAllowed: false },
            { firstName: 'mike', lastName: 'duncan', side: 'bride', plusOneAllowed: false },
            { firstName: 'casey', lastName: 'neely', side: 'bride', plusOneAllowed: false },
            { firstName: 'stewart', lastName: 'neely', side: 'bride', plusOneAllowed: false },
            { firstName: 'stacy', lastName: 'jorgensen', side: 'bride', plusOneAllowed: false },
            { firstName: 'james', lastName: 'jorgensen', side: 'bride', plusOneAllowed: false }
        ];

        // Initial registry items
        const gifts = [
            { name: 'Baking Dish', itemId: 'dish', unlimited: false },
            { name: 'Blanket', itemId: 'blanket', unlimited: false },
            { name: 'Blender', itemId: 'blender', unlimited: false },
            { name: 'Camera', itemId: 'camera', unlimited: false },
            { name: 'China', itemId: 'china', unlimited: false },
            { name: 'Coffee Machine', itemId: 'coffee', unlimited: false },
            { name: 'Crockpot', itemId: 'pot', unlimited: false },
            { name: 'Cutting Board', itemId: 'cutting', unlimited: false },
            { name: 'Dining Room Table', itemId: 'table', unlimited: false },
            { name: 'Drink Glasses', itemId: 'cups', unlimited: false },
            { name: 'Frying Pans', itemId: 'pans', unlimited: false },
            { name: 'Lamp', itemId: 'lamp', unlimited: false },
            { name: 'Silverware', itemId: 'silverware', unlimited: false },
            { name: 'Steamer', itemId: 'steamer', unlimited: false },
            { name: 'Money', itemId: 'money', unlimited: true }
        ];

        // Insert guests or update their plus-one permissions
        for (const guest of guests) {
            await users.updateOne(
                {
                    firstName: guest.firstName,
                    lastName: guest.lastName,
                    side: guest.side
                },
                {
                    $set: {
                        plusOneAllowed: guest.plusOneAllowed
                    }
                },
                { upsert: true }
            );
        }

        // Insert or update registry items
        for (const gift of gifts) {
            await registry.updateOne(
                { itemId: gift.itemId },
                {
                    $set: {
                        name: gift.name,
                        unlimited: gift.unlimited
                    },
                    $setOnInsert: {
                        reserved: false,
                        reservedBy: null
                    }
                },
                { upsert: true }
            );
        }

        // Ensure each guest can have only one RSVP
        await rsvps.createIndex(
            { userId: 1 },
            { unique: true }
        );

        console.log('Database successfully initialized!');
        console.log('Guests processed:', guests.length);
        console.log('Registry items processed:', gifts.length);

    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        await client.close();
    }
}

seedDatabase();